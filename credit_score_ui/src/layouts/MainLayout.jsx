
import React, { useMemo, useContext, useEffect } from 'react'

import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { 
  Search, 
  CirclePlus, 
  BarChart3, 
  ChevronsLeft,
  User,
  LogOut 
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import { Switch } from '@/components/ui/switch';
import { logout } from '@/services/authService';
import ProductContext from '@/context/ProductContext';

const MainLayout = () => {
    const location = useLocation();
    const productContext = useContext(ProductContext);
    const navigate = useNavigate();

    // Memoized user name retrieved from localStorage
    const userName = useMemo(() => {
        const user = JSON.parse(localStorage.getItem("user"));
        return user.first_name + " " + (user.last_name ? user.last_name : "");
    }, []);

    // Handle user logout and redirect to login
    const handleLogout = () => {
        logout();
        navigate("/login", { replace: true });
    }


  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* ---------------- HEADER ---------------- */}
      <div className="bg-gray-900 px-6 py-3 flex justify-between items-center border-b border-gray-900">
        <div className="text-teal-400 font-bold text-lg">
          Price Optimization Tool
        </div>
        {/* Right: User Info & Dropdown */}
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-400">Welcome, <span className="text-sm text-teal-400">{userName}</span></span>
          {/* User Dropdown Menu */}
        <DropdownMenu>
        <DropdownMenuTrigger asChild>
            <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-500 transition-colors">
            <User className="w-4 h-4 text-white" />
            </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="bg-gray-800 border-gray-700">
            <DropdownMenuItem 
            onClick={handleLogout}
            className="text-white hover:bg-gray-700 cursor-pointer"
            >
            <LogOut className="mr-2 h-4 w-4" />
            Logout
            </DropdownMenuItem>
        </DropdownMenuContent>
        </DropdownMenu>
        </div>
      </div>

      {/* ---------------- NAVIGATION BAR ---------------- */}
      <div className="bg-black px-6 py-4 border-gray-900">
        <div className="flex flex-wrap items-center justify-between">
          {/* Left Side - Breadcrumb and Toggle */}
          <div className="flex flex-wrap items-center gap-4">
            <Button 
            variant="ghost" 
            size="sm" 
            className="text-white hover:bg-transparent hover:text-teal-400 group"
            onClick={() => navigate(-1)}>
              <ChevronsLeft className="w-4 h-4 mr-2 text-teal-400 transition-transform duration-300 group-hover:-translate-x-1" />
              Back
            </Button>
            <span className="text-white font-medium">Create and Manage Product</span>

            {/* Demand Forecast Toggle (only visible on product-list page) */}
            {location.pathname === "/product-list" &&  <div className="flex items-center gap-2 ml-4 mb-1 md:mb-0">
            <Switch
                checked={productContext.demandForecastEnabled} 
                onCheckedChange={productContext.setDemandForecastEnabled}
                className="data-[state=checked]:bg-teal-500"
            />
            <span className="text-sm text-gray-300">With Demand Forecast</span>
            </div>}
          </div>

          {/* Right Side - Search, Filter, and Actions */}
          <div className="flex flex-wrap items-center gap-3 ml-2">
            {/* Search Box */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input 
                placeholder="Search" 
                value={productContext.searchKey}
                onChange={(e) => productContext.setSearchKey(e.target.value)}
                className="pl-10 w-64 bg-gray-700 border-teal-500 text-white placeholder-gray-400"
              />
            </div>
            {/* Category Filter */}
            <span className="text-sm text-gray-300">Category :</span>
            <Select
              value={productContext.category}
            onValueChange={(value) => productContext.setCategory(value)}
            >
              <SelectTrigger className="w-40 bg-gray-700 border-teal-500 text-white">
                <SelectValue placeholder=""/>
              </SelectTrigger>
              <SelectContent className='bg-gray-700 border-gray-600 text-white max-h-60 overflow-y-auto'>
                <SelectItem value="all">All</SelectItem>
                {
                    productContext.categoryList.map((category) => (
                        <SelectItem 
                        key={category.category_id} 
                        value={category.category_id.toString()}
                        >{category.name}</SelectItem>
                    ))
                }
              </SelectContent>
            </Select>

            {/* Add New Product (only on product-list page) */}
            {location.pathname === "/product-list" && <Button
            onClick={() => productContext.setIsProductModalOpen(true)} 
            className="bg-teal-400 hover:bg-teal-600 text-black">
              <CirclePlus className="w-4 h-4 mr-0" />
              Add New Product
            </Button>}
            
            {/* Demand Forecast Button (only on product-list page) */}
            {location.pathname === "/product-list" && <Button className="bg-teal-400 hover:bg-teal-600 text-black"
            disabled={!productContext.enableDemandForcastButton}
            onClick={() => productContext.setIsForecastModalOpen(true)}
            >
              <BarChart3 className="w-4 h-4 mr-0" />
              Demand Forecast
            </Button>}
          </div>
        </div>
      </div>

      {/* ---------------- MAIN CONTENT ---------------- */}
      <div className="flex-1 p-6">
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;