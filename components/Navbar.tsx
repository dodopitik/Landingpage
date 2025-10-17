import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/components/ui/menubar"

export function Navbar() {
  return (
    <nav className="bg-[#f6f6f6] shadow-md">
    <div className="container mx-auto flex items-center justify-center py-4 px-6 bg-[#f6f6f6] ">
        <Menubar>
          <MenubarMenu>
            <MenubarTrigger>Home</MenubarTrigger>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>About</MenubarTrigger>
          </MenubarMenu> <MenubarMenu>
            <MenubarTrigger>Porto</MenubarTrigger>
          </MenubarMenu> <MenubarMenu>
            <MenubarTrigger>Contact</MenubarTrigger>
          </MenubarMenu>
        </Menubar>
    </div>
    </nav>
      )
}
