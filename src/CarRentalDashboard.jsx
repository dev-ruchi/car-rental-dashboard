import React, { useState } from 'react';
import { 
  BarChart3, 
  Car, 
  Calendar, 
  Users, 
  Bell, 
  Settings, 
  CreditCard, 
  FileText, 
  PieChart,
  Filter,
  Search,
  ChevronDown,
  Clock,
  User,
  DollarSign,
  TrendingUp,
  LogOut,
  Menu,
  X
} from 'lucide-react';

const Dashboard = () => {
  const [selectedDate, setSelectedDate] = useState('Nov 20, 2024');
  const [selectedTime, setSelectedTime] = useState('10 AM');
  const [carFilter, setCarFilter] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Sample data
  const carStatusData = [
    { id: 1, carNumber: '6463', driver: 'Alex Norman', status: 'Completed', earning: '$5.84', statusColor: 'bg-green-500' },
    { id: 2, carNumber: '8901', driver: 'Beck Rahman', status: 'Pending', earning: '$0.00', statusColor: 'bg-yellow-500' },
    { id: 3, carNumber: '1291', driver: 'Luke Norton', status: 'Arrived', earning: '$8.20', statusColor: 'bg-blue-500' }
  ];

  const sidebarItems = [
    { icon: BarChart3, label: 'Dashboard', active: true },
    { icon: Users, label: 'Drivers' },
    { icon: Calendar, label: 'Bookings' },
    { icon: Bell, label: 'Notifications' },
    { icon: Settings, label: 'Settings' },
    { icon: CreditCard, label: 'Payment Details' },
    { icon: FileText, label: 'Transactions' },
    { icon: PieChart, label: 'Car Report' }
  ];

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-20 bg-black bg-opacity-50 lg:hidden"
          onClick={toggleSidebar}
        ></div>
      )}

      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-30
        w-64 bg-gray-900 text-white flex flex-col
        transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-4 lg:p-6 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Car className="h-6 w-6 lg:h-8 lg:w-8 text-blue-500" />
            <span className="text-lg lg:text-xl font-bold">CAR RENT</span>
          </div>
          <button 
            onClick={toggleSidebar}
            className="lg:hidden text-white"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        
        <nav className="flex-1 px-2 lg:px-4 overflow-y-auto">
          {sidebarItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className={`flex items-center space-x-3 px-3 lg:px-4 py-2 lg:py-3 rounded-lg mb-1 lg:mb-2 cursor-pointer transition-colors text-sm lg:text-base ${
                  item.active ? 'bg-blue-600' : 'hover:bg-gray-800'
                }`}
                onClick={() => setSidebarOpen(false)}
              >
                <Icon className="h-4 w-4 lg:h-5 lg:w-5 flex-shrink-0" />
                <span className="truncate">{item.label}</span>
              </div>
            );
          })}
        </nav>
        
        <div className="p-2 lg:p-4">
          <div 
            className="flex items-center space-x-3 px-3 lg:px-4 py-2 lg:py-3 hover:bg-gray-800 rounded-lg cursor-pointer text-sm lg:text-base"
            onClick={() => setSidebarOpen(false)}
          >
            <LogOut className="h-4 w-4 lg:h-5 lg:w-5 flex-shrink-0" />
            <span>Logout</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-white px-4 lg:px-6 py-3 lg:py-4 border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 lg:space-x-4">
              <button 
                onClick={toggleSidebar}
                className="lg:hidden text-gray-600"
              >
                <Menu className="h-6 w-6" />
              </button>
              <div>
                <h1 className="text-xl lg:text-2xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-sm lg:text-base text-gray-600 hidden sm:block">Today's Statistics</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 lg:space-x-4">
              <div className="relative hidden sm:block">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search here..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-32 lg:w-auto"
                />
              </div>
              <button className="sm:hidden p-2">
                <Search className="h-5 w-5 text-gray-400" />
              </button>
              <div className="w-8 h-8 bg-gray-300 rounded-full flex-shrink-0"></div>
            </div>
          </div>
        </div>

        {/* Main Dashboard Content */}
        <div className="flex-1 overflow-auto">
          <div className="p-3 sm:p-4 lg:p-6">
            {/* Mobile: Stack everything vertically */}
            {/* Desktop: Grid layout */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 lg:gap-6">
              
              {/* Left Column - Statistics */}
              <div className="xl:col-span-2 space-y-4 lg:space-y-6">
                {/* Income and Expenses Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
                  <div className="bg-white p-4 lg:p-6 rounded-lg shadow-sm">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4">
                      <div className="flex-1">
                        <h3 className="text-gray-500 text-sm">Income</h3>
                        <p className="text-xl lg:text-2xl font-bold text-gray-900">$9460.00</p>
                        <p className="text-xs lg:text-sm text-gray-600 mt-1">Compared to last week</p>
                        <p className="text-xs lg:text-sm text-gray-500 hidden lg:block">Last week: $9234.00</p>
                      </div>
                      <div className="text-right mt-2 sm:mt-0">
                        <span className="text-green-500 text-sm font-medium">+2.5%</span>
                        <p className="text-xs text-gray-500">Today</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-4 lg:p-6 rounded-lg shadow-sm">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4">
                      <div className="flex-1">
                        <h3 className="text-gray-500 text-sm">Expenses</h3>
                        <p className="text-xl lg:text-2xl font-bold text-gray-900">$5600.00</p>
                        <p className="text-xs lg:text-sm text-gray-600 mt-1">Compared to last week</p>
                        <p className="text-xs lg:text-sm text-gray-500 hidden lg:block">Last week: $5200.00</p>
                      </div>
                      <div className="text-right mt-2 sm:mt-0">
                        <span className="text-green-500 text-sm font-medium">+7.8%</span>
                        <p className="text-xs text-gray-500">Today</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hire vs Cancel Chart */}
                <div className="bg-white p-4 lg:p-6 rounded-lg shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4">
                    <h3 className="text-base lg:text-lg font-semibold text-gray-900">Hire vs Cancel</h3>
                    <span className="text-sm text-gray-500 mt-1 sm:mt-0">Today</span>
                  </div>
                  <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-start space-y-4 lg:space-y-0">
                    <div className="relative w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48 flex-shrink-0">
                      <div className="absolute inset-0 rounded-full" style={{
                        background: `conic-gradient(#10b981 0deg 195deg, #f59e0b 195deg 267deg, #ef4444 267deg 360deg)`
                      }}></div>
                      <div className="absolute inset-3 lg:inset-4 bg-white rounded-full flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-lg lg:text-2xl font-bold text-gray-900">54%</div>
                          <div className="text-xs lg:text-sm text-gray-500">Hired</div>
                        </div>
                      </div>
                    </div>
                    <div className="lg:ml-8 space-y-2 w-full lg:w-auto">
                      <div className="flex items-center justify-between lg:justify-start space-x-2">
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 bg-green-500 rounded-full flex-shrink-0"></div>
                          <span className="text-sm text-gray-700">Total Hired</span>
                        </div>
                        <span className="text-sm font-medium">54%</span>
                      </div>
                      <div className="flex items-center justify-between lg:justify-start space-x-2">
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 bg-yellow-500 rounded-full flex-shrink-0"></div>
                          <span className="text-sm text-gray-700">Total Cancelled</span>
                        </div>
                        <span className="text-sm font-medium">20%</span>
                      </div>
                      <div className="flex items-center justify-between lg:justify-start space-x-2">
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 bg-red-500 rounded-full flex-shrink-0"></div>
                          <span className="text-sm text-gray-700">Total Pending</span>
                        </div>
                        <span className="text-sm font-medium">26%</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Earnings Summary Chart */}
                <div className="bg-white p-4 lg:p-6 rounded-lg shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4">
                    <h3 className="text-base lg:text-lg font-semibold text-gray-900">Earning Summary</h3>
                    <div className="flex items-center space-x-2 mt-2 sm:mt-0">
                      <span className="text-sm text-gray-500">Mar 2023 - Oct 2023</span>
                      <ChevronDown className="w-4 h-4 text-gray-400" />
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 lg:gap-6 mb-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full flex-shrink-0"></div>
                      <span className="text-sm text-gray-600">Last 4 months</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full flex-shrink-0"></div>
                      <span className="text-sm text-gray-600">Same period last year</span>
                    </div>
                  </div>
                  <div className="h-24 lg:h-32 bg-gradient-to-r from-blue-100 to-green-100 rounded-lg flex items-end justify-between px-2 lg:px-4 pb-2 lg:pb-4 overflow-x-auto">
                    {['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'].map((month, index) => (
                      <div key={month} className="text-center flex-shrink-0 mx-1">
                        <div 
                          className="bg-blue-400 rounded-t-sm mb-2 mx-auto"
                          style={{ 
                            height: `${20 + index * 4}px`, 
                            width: window.innerWidth < 640 ? '12px' : '20px' 
                          }}
                        ></div>
                        <span className="text-xs text-gray-600">{month}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-4 lg:space-y-6">
                {/* Car Availability */}
                <div className="bg-white p-4 lg:p-6 rounded-lg shadow-sm">
                  <h3 className="text-base lg:text-lg font-semibold text-gray-900 mb-4">Car Availability</h3>
                  <div className="space-y-3 lg:space-y-4">
                    <div className="relative">
                      <select className="w-full p-3 border border-gray-300 rounded-lg appearance-none bg-white text-sm lg:text-base">
                        <option>Car number</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    </div>
                    <div className="relative">
                      <input
                        type="text"
                        value={selectedDate}
                        className="w-full p-3 border border-gray-300 rounded-lg text-sm lg:text-base"
                        readOnly
                      />
                      <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    </div>
                    <div className="relative">
                      <select className="w-full p-3 border border-gray-300 rounded-lg appearance-none bg-white text-sm lg:text-base">
                        <option>{selectedTime}</option>
                      </select>
                      <Clock className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    </div>
                    <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm lg:text-base">
                      Check
                    </button>
                  </div>
                </div>

                {/* Live Car Status */}
                <div className="bg-white p-4 lg:p-6 rounded-lg shadow-sm">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-base lg:text-lg font-semibold text-gray-900">Live Car Status</h3>
                    <Filter className="w-4 h-4 text-gray-400 cursor-pointer" />
                  </div>
                  
                  {/* Desktop Table View */}
                  <div className="hidden sm:block">
                    <div className="space-y-4">
                      <div className="grid grid-cols-4 gap-2 text-xs font-medium text-gray-500 pb-2 border-b">
                        <span>Car</span>
                        <span>Driver</span>
                        <span>Status</span>
                        <span>Earning</span>
                      </div>
                      {carStatusData.map((car) => (
                        <div key={car.id} className="grid grid-cols-4 gap-2 items-center py-2">
                          <span className="text-sm font-medium">{car.carNumber}</span>
                          <div className="flex items-center space-x-2">
                            <div className="w-5 h-5 lg:w-6 lg:h-6 bg-gray-300 rounded-full flex-shrink-0"></div>
                            <span className="text-xs lg:text-sm truncate">{car.driver}</span>
                          </div>
                          <div className="flex items-center space-x-1 lg:space-x-2">
                            <div className={`w-2 h-2 rounded-full ${car.statusColor} flex-shrink-0`}></div>
                            <span className="text-xs lg:text-sm">{car.status}</span>
                          </div>
                          <span className="text-xs lg:text-sm font-medium">{car.earning}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Mobile Card View */}
                  <div className="sm:hidden space-y-3">
                    {carStatusData.map((car) => (
                      <div key={car.id} className="border border-gray-200 rounded-lg p-3">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex items-center space-x-2">
                            <div className="w-6 h-6 bg-gray-300 rounded-full"></div>
                            <div>
                              <div className="text-sm font-medium">Car {car.carNumber}</div>
                              <div className="text-xs text-gray-500">{car.driver}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium">{car.earning}</div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className={`w-2 h-2 rounded-full ${car.statusColor}`}></div>
                          <span className="text-sm">{car.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;