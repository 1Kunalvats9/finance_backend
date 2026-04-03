import prisma from "../../config/database"


export class DashboardRepository {
    async getTotalIncome(){
        const income = await prisma.record.aggregate({
            _sum:{amount: true},
            where: {
                type:'INCOME',
                isDeleted: false 
            }
        })

        return income
    }

    async getTotalExpense() {
        const expense = await prisma.record.aggregate({
            _sum:{amount: true},
            where: {
                type:'EXPENSE',
                isDeleted: false 
            }
        })

        return expense
    }


    async getCategoryTotal() {
        const totals = prisma.record.groupBy({
            by: ['category'],
            where: {
                isDeleted: false,
            },
            _sum: {
                amount: true,
            },
        });
        return totals
    }

    async getRecentActivity(limit: number) {
        const activity = await prisma.record.findMany({
            where: {
                isDeleted: false 
            },
            orderBy: {
                date: 'desc'
            },
            take: limit
        })

        return activity
    }

    async getMonthlyTrends() {
        const trends = await prisma.$queryRaw`
            SELECT 
                DATE_TRUNC('month', date) as month,
                type,
                SUM(amount) as total
            FROM records
            WHERE "isDeleted" = false
            GROUP BY DATE_TRUNC('month', date), type
            ORDER BY month DESC
            LIMIT 12
        `

        return trends 
    }
}