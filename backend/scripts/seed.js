const bcrypt = require('bcryptjs');
const pool = require('../src/config/database');
require('dotenv').config();

async function seed() {
  try {
    console.log('🌱 Seeding database...');

    // Create admin user
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@travelagency.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'Admin123!';
    const adminName = process.env.ADMIN_NAME || 'System Administrator';

    const adminPasswordHash = await bcrypt.hash(adminPassword, 10);

    const adminResult = await pool.query(
      `INSERT INTO users (email, password_hash, full_name, role)
       VALUES ($1, $2, $3, 'admin')
       ON CONFLICT (email) DO NOTHING
       RETURNING id`,
      [adminEmail, adminPasswordHash, adminName]
    );

    if (adminResult.rows.length > 0) {
      console.log(`✅ Admin user created: ${adminEmail}`);
    } else {
      console.log(`ℹ️  Admin user already exists: ${adminEmail}`);
    }

    // Create sample staff user
    const staffPassword = await bcrypt.hash('Staff123!', 10);
    const staffResult = await pool.query(
      `INSERT INTO users (email, password_hash, full_name, role)
       VALUES ($1, $2, $3, 'staff')
       ON CONFLICT (email) DO NOTHING
       RETURNING id`,
      ['staff@travelagency.com', staffPassword, 'Staff User']
    );

    let staffId;
    if (staffResult.rows.length > 0) {
      staffId = staffResult.rows[0].id;
      console.log('✅ Sample staff user created: staff@travelagency.com');
    } else {
      const existing = await pool.query(
        'SELECT id FROM users WHERE email = $1',
        ['staff@travelagency.com']
      );
      staffId = existing.rows[0].id;
      console.log('ℹ️  Sample staff user already exists');
    }

    // Create sample customers
    const customers = [
      {
        fullName: 'Ahmad bin Abdullah',
        phone: '+60123456789',
        icPassport: '920101-01-1234',
        email: 'ahmad@email.com',
        nationality: 'Malaysian',
        customerType: 'individual',
      },
      {
        fullName: 'Siti Nurhaliza',
        phone: '+60129876543',
        icPassport: '880505-03-5678',
        email: 'siti@email.com',
        nationality: 'Malaysian',
        customerType: 'individual',
      },
      {
        fullName: 'Lee Wei Ming',
        phone: '+60187654321',
        icPassport: 'A12345678',
        email: 'lee@email.com',
        nationality: 'Singaporean',
        customerType: 'individual',
      },
      {
        fullName: 'Puan Fatimah Travel Sdn Bhd',
        phone: '+60312345678',
        icPassport: '201234567890',
        email: 'corporate@fatimahtravel.com',
        nationality: 'Malaysian',
        customerType: 'corporate',
      },
    ];

    for (const customer of customers) {
      const result = await pool.query(
        `INSERT INTO customers (full_name, phone, ic_passport, email, nationality, customer_type, created_by, notes)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         ON CONFLICT (ic_passport) DO NOTHING
         RETURNING id`,
        [
          customer.fullName,
          customer.phone,
          customer.icPassport,
          customer.email,
          customer.nationality,
          customer.customerType,
          staffId,
          'Sample customer data',
        ]
      );

      if (result.rows.length > 0) {
        console.log(`✅ Sample customer created: ${customer.fullName}`);
      }
    }

    // Create sample bookings
    const customersResult = await pool.query('SELECT id FROM customers LIMIT 3');
    const customerIds = customersResult.rows.map(row => row.id);

    if (customerIds.length > 0) {
      const bookings = [
        {
          customerId: customerIds[0],
          packageType: 'umrah',
          packageName: 'Umrah Premium Package - Ramadan 2026',
          travelStartDate: '2026-03-15',
          travelEndDate: '2026-03-25',
          numberOfTravelers: 2,
          price: 12500.00,
          paymentStatus: 'partial',
          paymentMethod: 'transfer',
          bookingStatus: 'confirmed',
          notes: 'Booking for 2 pax, deposit paid RM5000',
        },
        {
          customerId: customerIds[1],
          packageType: 'haji',
          packageName: 'Haji Savings Plan 2027',
          travelStartDate: '2027-06-10',
          travelEndDate: '2027-07-05',
          numberOfTravelers: 1,
          price: 28000.00,
          paymentStatus: 'unpaid',
          paymentMethod: null,
          bookingStatus: 'pending',
          notes: 'Early registration, payment plan arranged',
        },
        {
          customerId: customerIds[2],
          packageType: 'travel',
          packageName: 'Istanbul & Cappadocia 8D7N',
          travelStartDate: '2026-04-20',
          travelEndDate: '2026-04-27',
          numberOfTravelers: 4,
          price: 8500.00,
          paymentStatus: 'paid',
          paymentMethod: 'cash',
          bookingStatus: 'confirmed',
          notes: 'Family package, fully paid',
        },
      ];

      for (const booking of bookings) {
        await pool.query(
          `INSERT INTO bookings (
            customer_id, package_type, package_name, travel_start_date, travel_end_date,
            number_of_travelers, price, payment_status, payment_method, booking_status, notes, created_by
           )
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)`,
          [
            booking.customerId,
            booking.packageType,
            booking.packageName,
            booking.travelStartDate,
            booking.travelEndDate,
            booking.numberOfTravelers,
            booking.price,
            booking.paymentStatus,
            booking.paymentMethod,
            booking.bookingStatus,
            booking.notes,
            staffId,
          ]
        );
        console.log(`✅ Sample booking created: ${booking.packageName}`);
      }
    }

    console.log('\n🎉 Database seeding completed!');
    console.log('\n📝 Login credentials:');
    console.log(`   Admin: ${adminEmail} / ${adminPassword}`);
    console.log(`   Staff: staff@travelagency.com / Staff123!`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

seed();
