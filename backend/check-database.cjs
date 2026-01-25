const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function checkDatabase() {
    console.log('🔍 Checking Prisma Database...\n');
    
    try {
        // Check all users
        const users = await prisma.user.findMany();
        console.log('📱 Users in database:', users.length);
        users.forEach(user => {
            console.log(`  - ${user.email} (${user.firebaseUID})`);
        });
        
        // Check password reset requests
        const resetRequests = await prisma.passwordResetRequest.findMany();
        console.log('\n🔐 Password Reset Requests:', resetRequests.length);
        resetRequests.forEach(req => {
            console.log(`  - ${req.email} | Token: ${req.token.substring(0, 20)}... | Used: ${req.used} | Status: ${req.status}`);
        });
        
        console.log('\n✅ Database connection successful!');
        
    } catch (error) {
        console.error('❌ Database error:', error);
    } finally {
        await prisma.$disconnect();
    }
}

checkDatabase();
