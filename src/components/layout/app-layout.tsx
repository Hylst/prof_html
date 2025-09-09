
"use client";

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  BookOpen,
  User,
  Settings,
  Menu,
  BrainCircuit,
  Info,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDrag } from 'react-use-gesture';


const navItems = [
    { href: "/", label: "Tableau de Bord", icon: LayoutDashboard },
    { href: "/lessons", label: "Leçons", icon: BookOpen },
    { href: "/quiz", label: "Quiz", icon: BrainCircuit },
];

const footerNavItems = [
    { href: "/profile", label: "Profil", icon: User },
    { href: "/settings", label: "Paramètres", icon: Settings },
    { href: "/about", label: "À Propos", icon: Info },
];

function Logo() {
    const { toggleSidebar } = useSidebar();
    return (
        <SidebarMenuButton asChild>
            <button onClick={toggleSidebar} className="flex items-center gap-2 text-left">
                <svg
                    className="h-6 w-6 text-primary"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    >
                    <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M16.3448 3.125C16.3448 3.125 9.59479 3.125 8.46979 3.125C4.24479 3.125 3.125 4.24479 3.125 8.46979V15.5302C3.125 19.7552 4.24479 20.875 8.46979 20.875C9.59479 20.875 16.3448 20.875 16.3448 20.875C20.5698 20.875 21.6896 19.7552 21.6896 15.5302V8.46979C21.6896 4.24479 20.5698 3.125 16.3448 3.125Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    ></path>
                    <path
                        d="M9.13542 9.47917L7.29167 11.3229L9.13542 13.1667"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    ></path>
                    <path
                        d="M14.8646 9.47917L16.7083 11.3229L14.8646 13.1667"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    ></path>
                </svg>
                <span className="font-headline text-lg font-bold">Maîtrise HTML</span>
            </button>
        </SidebarMenuButton>
    )
}

function AppLayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { isMobile, setOpenMobile } = useSidebar();
  
  const bind = useDrag(
    ({ down, movement: [mx], direction: [xDir], velocity, distance }) => {
      if (isMobile) {
        if (velocity > 0.2 && distance > 50) { // Check for a firm swipe
          if (xDir > 0) { // Swipe right to open
            setOpenMobile(true);
          } else { // Swipe left to close
            setOpenMobile(false);
          }
        } else {
            // reset on tap
            if(!down && mx !== 0) setOpenMobile(false);
        }
      }
    },
    { axis: 'x' } // Only listen to horizontal drags
  );

  return (
    <>
      <Sidebar collapsible="icon" className="group/sidebar">
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
             {footerNavItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton asChild isActive={pathname === item.href} tooltip={item.label}>
                   <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset {...(isMobile ? bind() : {})}>
        <div className="relative flex-1">
          <header className="absolute top-0 left-0 p-4 z-40 md:hidden">
              <SidebarTrigger>
                  <Menu/>
              </SidebarTrigger>
          </header>
          <main className="flex-1 overflow-y-auto p-4 pt-16 md:p-6 md:pt-6">
              {children}
          </main>
        </div>
      </SidebarInset>
    </>
  );
}


export default function AppLayout({ children }: { children: React.ReactNode }) {
    return (
        <SidebarProvider>
            <AppLayoutContent>{children}</AppLayoutContent>
        </SidebarProvider>
    );
}
