import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Phone,
  Building2,
  Target,
  RefreshCw,
  DollarSign,
  Car,
  TrendingUp,
  Clock,
  Sparkles,
  Brain,
  ChevronDown
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from '@/components/ui/sidebar';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';

const navigation = [
  {
    section: 'Core Analytics',
    items: [
      { name: 'Executive Dashboard', path: '/', icon: LayoutDashboard },
      { name: 'Acquisition Intelligence', path: '/acquisition', icon: Target },
      { name: 'CEC Qualification', path: '/cec', icon: Phone },
      { name: 'Sales Conversion', path: '/conversion', icon: Building2 },
      { name: 'Re-engagement Hub', path: '/reengagement', icon: RefreshCw },
    ]
  },
  {
    section: 'Strategic Views',
    items: [
      { name: 'Marketing ROI', path: '/marketing', icon: DollarSign },
      { name: 'Product Demand', path: '/product', icon: Car },
      { name: 'Trends & Cohorts', path: '/trends', icon: TrendingUp },
    ]
  },
  {
    section: 'Operational Tools',
    items: [
      { name: 'Lead Aging Monitor', path: '/aging', icon: Clock, badge: 47 },
      { name: 'What-If Simulator', path: '/simulator', icon: Sparkles },
    ]
  },
  {
    section: 'AI-Powered',
    items: [
      { name: 'AI Daily Briefing', path: '/ai-briefing', icon: Brain },
    ]
  }
];

const AppSidebar = () => {
  const location = useLocation();
  const [expandedSections, setExpandedSections] = React.useState(
    navigation.map(n => n.section)
  );

  const toggleSection = (section) => {
    setExpandedSections(prev =>
      prev.includes(section)
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="px-2 py-2">
          <div className="text-xl font-bold text-sidebar-primary">Lead Command Center</div>
          <div className="text-xs text-sidebar-foreground/70 mt-1">Al Futtaim Automotive</div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        {navigation.map((group) => (
          <Collapsible
            key={group.section}
            open={expandedSections.includes(group.section)}
            onOpenChange={() => toggleSection(group.section)}
            className="group/collapsible"
          >
            <SidebarGroup>
              <CollapsibleTrigger asChild>
                <SidebarGroupLabel className="cursor-pointer hover:text-sidebar-foreground flex items-center justify-between w-full uppercase tracking-wider">
                  {group.section}
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 transition-transform",
                      expandedSections.includes(group.section) && "rotate-180"
                    )}
                  />
                </SidebarGroupLabel>
              </CollapsibleTrigger>

              <CollapsibleContent>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {group.items.map((item) => {
                      const isActive = location.pathname === item.path;
                      return (
                        <SidebarMenuItem key={item.path}>
                          <SidebarMenuButton
                            asChild
                            isActive={isActive}
                            tooltip={item.name}
                          >
                            <NavLink to={item.path}>
                              <item.icon className="w-5 h-5" />
                              <span>{item.name}</span>
                            </NavLink>
                          </SidebarMenuButton>
                          {item.badge && (
                            <SidebarMenuBadge className="bg-destructive text-destructive-foreground">
                              {item.badge}
                            </SidebarMenuBadge>
                          )}
                        </SidebarMenuItem>
                      );
                    })}
                  </SidebarMenu>
                </SidebarGroupContent>
              </CollapsibleContent>
            </SidebarGroup>
          </Collapsible>
        ))}
      </SidebarContent>

      <SidebarRail />
    </Sidebar>
  );
};

export default AppSidebar;
