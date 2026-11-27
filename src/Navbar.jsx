import { useState } from "react";
import {
  NavbarContainer,
  Logo,
  Menu,
  MenuItem,
  ToggleButton,
} from "./NavbarStyles";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <NavbarContainer>
      <Logo>MyLogo</Logo>

      {/* زر التبديل يظهر فقط في الشاشات الصغيرة */}
      <ToggleButton onClick={() => setIsOpen(!isOpen)}>
        <span />
        <span />
        <span />
      </ToggleButton>

      {/* نمرر حالة isOpen للـ Styled Component */}
      <Menu $isOpen={isOpen}>
        <MenuItem>Home</MenuItem>
        <MenuItem>Services</MenuItem>
        <MenuItem>About</MenuItem>
        <MenuItem>Contact</MenuItem>
      </Menu>
    </NavbarContainer>
  );
};

export default Navbar;
