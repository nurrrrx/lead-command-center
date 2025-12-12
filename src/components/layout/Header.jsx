import React from 'react';
import { Bell, Search, RefreshCw, Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useTheme } from '@/components/theme-provider';
import { useFilters } from '@/context/FilterContext';
import { getBrandsForCountry } from '@/data/config/brands';
import { getBranchesForCountry } from '@/data/config/geography';
import { getPeriodLabel } from '@/data/utils/formatters';

const Header = () => {
  const [lastUpdated, setLastUpdated] = React.useState(new Date());
  const { theme, setTheme } = useTheme();
  const { filters, setFilter } = useFilters();

  // Get available brands based on selected country
  const availableBrands = React.useMemo(() => {
    return getBrandsForCountry(filters.country);
  }, [filters.country]);

  // Get available branches based on selected country
  const availableBranches = React.useMemo(() => {
    return getBranchesForCountry(filters.country);
  }, [filters.country]);

  // Reset brand/branch if they become invalid after country change
  React.useEffect(() => {
    if (filters.brand !== 'all') {
      const brandExists = availableBrands.some(b => b.id === filters.brand);
      if (!brandExists) {
        setFilter('brand', 'all');
      }
    }
  }, [filters.country, filters.brand, availableBrands, setFilter]);

  React.useEffect(() => {
    if (filters.branch !== 'all') {
      const branchExists = availableBranches.some(b => b.id === filters.branch);
      if (!branchExists) {
        setFilter('branch', 'all');
      }
    }
  }, [filters.country, filters.branch, availableBranches, setFilter]);

  // Get period display label
  const periodLabel = getPeriodLabel(filters.period, filters.year, filters.month);

  return (
    <header className="bg-card border-b border-border px-4 py-3 flex items-center justify-between">
      {/* Left: Sidebar Trigger & Filters */}
      <div className="flex items-center gap-3">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="h-6" />

        {/* Period Filter */}
        <Select
          value={filters.period}
          onValueChange={(value) => setFilter('period', value)}
        >
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Select period" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="mtd">MTD {periodLabel}</SelectItem>
            <SelectItem value="qtd">QTD Q{Math.ceil(filters.month / 3)} {filters.year}</SelectItem>
            <SelectItem value="ytd">YTD {filters.year}</SelectItem>
          </SelectContent>
        </Select>

        {/* Country Filter */}
        <Select
          value={filters.country}
          onValueChange={(value) => setFilter('country', value)}
        >
          <SelectTrigger className="w-[120px]">
            <SelectValue placeholder="Country" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Countries</SelectItem>
            <SelectItem value="uae">UAE</SelectItem>
            <SelectItem value="ksa">KSA</SelectItem>
          </SelectContent>
        </Select>

        {/* Brand Filter */}
        <Select
          value={filters.brand}
          onValueChange={(value) => setFilter('brand', value)}
        >
          <SelectTrigger className="w-[130px]">
            <SelectValue placeholder="Brand" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Brands</SelectItem>
            {availableBrands.map((brand) => (
              <SelectItem key={brand.id} value={brand.id}>
                {brand.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Channel Filter */}
        <Select
          value={filters.channel}
          onValueChange={(value) => setFilter('channel', value)}
        >
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Channel" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Channels</SelectItem>
            <SelectItem value="retail">Retail</SelectItem>
            <SelectItem value="corporate">Corporate</SelectItem>
            <SelectItem value="fleet">Fleet</SelectItem>
          </SelectContent>
        </Select>

        {/* Branch Filter */}
        <Select
          value={filters.branch}
          onValueChange={(value) => setFilter('branch', value)}
        >
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Branch" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Branches</SelectItem>
            {availableBranches.map((branch) => (
              <SelectItem key={branch.id} value={branch.id}>
                {branch.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Right: Status & Actions */}
      <div className="flex items-center gap-4">
        {/* Live Status */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
          <span>Live</span>
          <span className="text-muted-foreground/50">|</span>
          <span>Updated {lastUpdated.toLocaleTimeString()}</span>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => setLastUpdated(new Date())}
              >
                <RefreshCw className="w-4 h-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Refresh data</TooltipContent>
          </Tooltip>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search..."
            className="pl-10 w-[200px]"
          />
        </div>

        {/* Notifications */}
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full"></span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>Notifications</TooltipContent>
        </Tooltip>

        {/* Theme Toggle */}
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            {theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          </TooltipContent>
        </Tooltip>

        {/* User */}
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Avatar className="h-8 w-8">
                <AvatarImage src="" alt="User" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
            </Button>
          </TooltipTrigger>
          <TooltipContent>Profile</TooltipContent>
        </Tooltip>
      </div>
    </header>
  );
};

export default Header;
