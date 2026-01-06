import { useLocation } from 'react-router-dom'; 
import { FaBell } from "react-icons/fa";
import "./style/Headers.css";
const getPageInfo = (pathname, firstName) => {
    const normalizedPath = pathname.toLowerCase();
    if (normalizedPath === '/dashboard' || normalizedPath === '/') {
        return {
            title: `Welcome, ${firstName}!`,
            subtitle: "Here's an overview of your work status",
            isDashboard: true
        };
    }
    const pathMap = {
        '/attendance': { title: 'Attendance', subtitle: 'View and manage your attendance records' },
        '/leaves': { title: 'Leaves', subtitle: 'Apply for leave or check your leave balance' },
        '/salary': { title: 'HR Panel', subtitle: 'View payslips and salary details' },
        '/queries': { title: 'Query', subtitle: 'Ask for HR/Admin support'},
         '/claims': { title: 'Claims', subtitle: 'Ask for Claims'},
         '/wfh': { title: 'WFH', subtitle: 'Ask for WFH'}
    };
    return pathMap[normalizedPath] || {
        title: normalizedPath.substring(1) || 'Page', 
        subtitle: 'Viewing details for this page'
    };
};
export const Headers = ({ username }) => {
    const location = useLocation();
    const firstName = username ? username.split(' ')[0] : 'User';
    const { title, subtitle, isDashboard } = getPageInfo(location.pathname, firstName);
    return (
        <div className="header-container">
            <div className="header-left">
                 <h1 className={`welcome-title ${!isDashboard ? 'page-title-style' : ''}`}>
                    {title}
                </h1>
                {isDashboard && (
                    <p className="overview-text">
                        {subtitle}
                    </p>
                )}
            </div>
            <div className="header-right">
                <div className="notification">
                    <FaBell className="bell-icon" />
                    <span className="badge">3</span>
                </div>
                <div className="divider"></div>
                <div className="user-profile">
                    <img 
                    src="https://picsum.photos/id/1005/38/38" 
                    alt="User Avatar" 
                    className="user-avatar-img"
                    />
                    <div className="user-info">
                        <p className="user-name">{firstName}</p>
                        <p className="user-role">Employee</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
