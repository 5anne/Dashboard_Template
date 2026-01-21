import Tonnage from "./Tonnage";
import DashboardStat from "./DashboardStat";
import HighestSelling from "./HighestSelling";
import ProfitCalculation from "./ProfitCalculation";
import EarningReportChart from "./EarningReportChart";
import OverallProfitChart from "./OverallProfitChart";
import ProductWiseCalculation from "./ProductWiseCalculation";

const DashboardLayout = () => {
    return (
        <div>
            <DashboardStat />
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-6">
                <div className="col-span-1 xl:col-span-2">
                    <EarningReportChart />
                </div>
                <div className="col-span-1">
                    <ProductWiseCalculation />
                </div>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-6">
                <div className="col-span-1">
                    <HighestSelling />
                </div>
                <div className="col-span-1">
                    <Tonnage />
                </div>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-5 gap-6 mt-6">
                <div className="col-span-1 xl:col-span-3">
                    <ProfitCalculation />
                </div>
                <div className="col-span-1 xl:col-span-2">
                    <OverallProfitChart />
                </div>
            </div>
        </div>
    );
};

export default DashboardLayout;