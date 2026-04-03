import { DashboardRepository } from "./dashboard.repository";


export class DashboardService {
    private repository: DashboardRepository

    constructor(){
        this.repository = new DashboardRepository()
    }

    async getSummary() {
        const [incomeResult, expensesResult, categories, recent] = await Promise.all([
            this.repository.getTotalIncome(),
            this.repository.getTotalExpense(),
            this.repository.getCategoryTotal(),
            this.repository.getRecentActivity(5)
        ])

        const incomeAmount = Number(incomeResult._sum.amount || 0);
        const expenseAmount = Number(expensesResult._sum.amount || 0);
        const netBalance = incomeAmount - expenseAmount;

        return {
            totalIncome: incomeAmount, 
            totalExpense: expenseAmount, 
            netBalance: netBalance, 
            categories: categories,
            recentActivity: recent
        }
    }

    async getTrends() {
        const trends = await this.repository.getMonthlyTrends();

        return trends 
    }
}