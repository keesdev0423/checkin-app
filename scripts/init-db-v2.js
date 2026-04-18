import mysql from 'mysql2/promise';
import fs from 'fs';
import path from 'path';

async function initDatabase() {
  let connection;
  try {
    // Step 1: Connect without database
    console.log('Connecting to MySQL...');
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || '127.0.0.1',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
    });
    console.log('✅ Connected to MySQL');

    // Step 2: Create database
    console.log('Creating database...');
    await connection.query('CREATE DATABASE IF NOT EXISTS checkin_db');
    console.log('✅ Database created or exists');

    // Step 3: Use database
    await connection.query('USE checkin_db');
    console.log('✅ Using checkin_db');

    // Step 4: Execute SQL script
    console.log('Reading SQL file...');
    const sqlPath = path.join(process.cwd(), 'database', 'checkin_database.sql');
    let sqlContent = fs.readFileSync(sqlPath, 'utf8');
    console.log('✅ SQL file read');

    // Step 5: Extract and execute individual statements
    // Remove comments and split by semicolon
    const lines = sqlContent.split('\n');
    let currentStatement = '';
    const statements = [];

    for (const line of lines) {
      const trimmedLine = line.trim();
      
      // Skip empty lines and comments
      if (!trimmedLine || trimmedLine.startsWith('--') || trimmedLine.startsWith('/*')) {
        continue;
      }
      
      currentStatement += ' ' + trimmedLine;
      
      if (trimmedLine.endsWith(';')) {
        const stmt = currentStatement.trim().slice(0, -1).trim();
        if (stmt.length > 0) {
          statements.push(stmt);
        }
        currentStatement = '';
      }
    }

    console.log(`Found ${statements.length} SQL statements`);

    let successCount = 0;
    let errorCount = 0;

    for (let i = 0; i < statements.length; i++) {
      const statement = statements[i];
      try {
        await connection.query(statement);
        successCount++;
        if (statement.toUpperCase().includes('CREATE TABLE')) {
          console.log(`  ✅ [${i + 1}/${statements.length}] Table created/exists`);
        }
      } catch (error) {
        if (error.message.includes('already exists') || 
            error.message.includes('Duplicate entry') ||
            error.message.includes('already has a primary key')) {
          successCount++;
          console.log(`  ℹ️  [${i + 1}/${statements.length}] Skipped (already exists)`);
        } else {
          errorCount++;
          console.log(`  ❌ [${i + 1}/${statements.length}] Error: ${error.message}`);
          console.log(`     Statement: ${statement.substring(0, 80)}...`);
        }
      }
    }

    console.log('\n=== Summary ===');
    console.log(`✅ Successful: ${successCount}`);
    if (errorCount > 0) {
      console.log(`❌ Errors: ${errorCount}`);
    }

    // Verify tables exist
    const [tables] = await connection.query("SHOW TABLES");
    console.log(`\n📊 Tables in database: ${tables.length}`);
    for (const table of tables) {
      const tableName = Object.values(table)[0];
      console.log(`   - ${tableName}`);
    }

    if (tables.length === 0) {
      throw new Error('No tables were created!');
    }

    // Create admin user if it doesn't exist
    console.log('\nSetting up admin user...');
    await connection.query(
      `INSERT INTO users (id, fullName, role, password) VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE id=id`,
      ['admin', 'Administrador del Sistema', 'admin', 'admin']
    );
    console.log('✅ Admin user ready: admin / admin');

    console.log('\n✅ Database initialization complete!');

  } catch (error) {
    console.error('❌ Fatal error:', error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

initDatabase().catch(err => {
  console.error('Unhandled error:', err);
  process.exit(1);
});
