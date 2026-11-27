import styled from "styled-components";

export const NavbarContainer = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 2rem;
  background: #333;
  color: white;
  height: 80px;
  position: relative;
`;

export const Logo = styled.div`
  font-size: 1.5rem;
  font-weight: bold;
`;

export const Menu = styled.ul`
  display: flex;
  list-style: none;
  gap: 2rem;

  @media (max-width: 768px) {
    flex-direction: column;
    background: #444;
    position: absolute;
    top: 80px;
    left: ${({ $isOpen }) => ($isOpen ? "0" : "-150%")}; // تحريك القائمة
    width: 100%;
    height: 90vh;
    transition: all 0.3s ease-in-out;
    padding: 2rem;
  }
`;

export const MenuItem = styled.li`
  cursor: pointer;
  &:hover {
    color: #f0ad4e;
  }
`;

export const ToggleButton = styled.div`
  display: none;
  cursor: pointer;
  flex-direction: column;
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
