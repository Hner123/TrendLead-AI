"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    const user = await prisma.user.upsert({
        where: { email: 'owner@trendlead.local' },
        update: { name: 'Owner User' },
        create: {
            email: 'owner@trendlead.local',
            name: 'Owner User',
            clerkUserId: 'dev_owner',
        },
    });
    const organization = await prisma.organization.upsert({
        where: { id: 'org_seed_trendlead' },
        update: { name: 'TrendLead Demo Org' },
        create: {
            id: 'org_seed_trendlead',
            name: 'TrendLead Demo Org',
            plan: 'pro',
        },
    });
    await prisma.organizationMember.upsert({
        where: {
            organizationId_userId: {
                organizationId: organization.id,
                userId: user.id,
            },
        },
        update: { role: client_1.MembershipRole.OWNER },
        create: {
            organizationId: organization.id,
            userId: user.id,
            role: client_1.MembershipRole.OWNER,
        },
    });
    const project = await prisma.project.upsert({
        where: { id: 'proj_seed_gym' },
        update: { name: 'Gym Promo Leads PH' },
        create: {
            id: 'proj_seed_gym',
            organizationId: organization.id,
            name: 'Gym Promo Leads PH',
            targetNiche: 'gym membership promo',
            targetGeo: { country: 'PH', city: 'Cebu' },
        },
    });
    const search = await prisma.search.upsert({
        where: { id: 'search_seed_gym' },
        update: { query: 'gym membership promo', status: client_1.SearchStatus.COMPLETED },
        create: {
            id: 'search_seed_gym',
            projectId: project.id,
            query: 'gym membership promo',
            country: 'PH',
            city: 'Cebu',
            language: 'en',
            status: client_1.SearchStatus.COMPLETED,
        },
    });
    await prisma.trendQuery.upsert({
        where: { id: 'tq_seed_1' },
        update: { inputValue: 'gym membership promo' },
        create: {
            id: 'tq_seed_1',
            searchId: search.id,
            inputType: 'keyword',
            inputValue: 'gym membership promo',
        },
    });
    await prisma.lead.upsert({
        where: { id: 'lead_seed_1' },
        update: { companyName: 'PeakForm Fitness Cebu' },
        create: {
            id: 'lead_seed_1',
            projectId: project.id,
            companyName: 'PeakForm Fitness Cebu',
            niche: 'gym',
            subNiche: 'membership offers',
            pageUrl: 'https://facebook.com/peakformcebu',
            website: 'https://peakform.ph',
            email: 'hello@peakform.ph',
            phone: '+63-32-555-1200',
            city: 'Cebu',
            country: 'PH',
            language: 'en',
            adActivityDetected: true,
            adThemes: ['new member discount', 'summer shred challenge'],
            trendMatched: 'gym membership promo',
            ownerUserId: user.id,
            sourceProvenance: ['seed'],
        },
    });
}
main()
    .then(async () => {
    await prisma.$disconnect();
})
    .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
});
//# sourceMappingURL=seed.js.map