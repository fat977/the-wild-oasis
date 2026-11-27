import { useState } from "react";

import styled from "styled-components";
import Logo from "./Logo";
import MainNav from "./MainNav";

const StyledSidebar = styled.aside`
  grid-row: 1 / -1;
  width: 26rem;
  background-color: var(--color-grey-0);
  padding: 2rem;
  border-right: 1px solid var(--color-grey-100);
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
  posiion: relative;
  @media (max-width: 768px) {
    width: 7rem;
    flex-direction: column;
  }
`;
const ToggleButton = styled.div`
  display: none;
  cursor: pointer;
  flex-direction: column;
  justify-content: center;
  gap: 5px;

  span {
    height: 2px;
    width: 25px;
    background: white;
  }

  @media (max-width: 768px) {
    display: flex;
  }
`;
function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <StyledSidebar>
      <Logo />
      {/* زر التبديل يظهر فقط في الشاشات الصغيرة */}
      <ToggleButton onClick={() => setIsOpen(!isOpen)}>
        <span />
        <span />
        <span />
      </ToggleButton>
      <MainNav isOpen={isOpen} />
      {/* <Uploader /> */}
    </StyledSidebar>
  );
}

export default Sidebar;
