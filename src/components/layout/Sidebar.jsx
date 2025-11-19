import { LayoutDashboard, Database, Users, BarChart3, ToggleRight, BookOpen, MessageSquare, SquareFunction } from 'lucide-react'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar-simple'
import { AiOutlineAppstoreAdd } from "react-icons/ai";

const navItems = [
  { title: 'Dashboard', icon: LayoutDashboard, isActive: false },
  { title: 'Applications', icon: AiOutlineAppstoreAdd, isActive: true },
  { title: 'Databases', icon: Database, isActive: false },
  { title: 'Functions', icon: SquareFunction, isActive: false },
  // { title: 'FinOps', icon: BarChart3, isActive: false },
  { title: 'Settings', icon: ToggleRight, isActive: false },
]

function AppSidebar() {
  return (
    <Sidebar className="hidden lg:flex !bg-slate-950 !border-white/5">
      <SidebarHeader className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-lg font-semibold text-white">
            OE
          </div>
          <div>
            <p className="text-base font-semibold text-white">OneElastic</p>
            <p className="text-xs text-slate-400 ">Workspace</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-3 relative">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => {
                const Icon = item.icon
                return (
                  <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        isActive={item.isActive}
                        aria-current={item.isActive ? 'page' : undefined}
                        className={
                          item.isActive
                            ? '!bg-blue-500/20 !text-white rounded-md'
                            : '!text-slate-400 hover:!bg-blue-500/10 hover:!text-white'
                        }
                      >
                          <Icon className="h-5 w-5" />
                          <span>{item.title}</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        
        <div className="absolute bottom-6 left-0 w-full px-6">
          <div className="flex flex-col gap-3">
            <a className="flex items-center gap-3 text-slate-400 hover:text-white">
              <BookOpen className="h-4 w-4" />
              <span className="text-sm">Documentation</span>
            </a>

            <a className="flex items-center gap-3 text-slate-400 hover:text-white">
              <MessageSquare className="h-4 w-4" />
              <span className="text-sm">Support</span>
            </a>
          </div>
        </div>
      </SidebarContent>
    </Sidebar>
  )
}

export default AppSidebar

