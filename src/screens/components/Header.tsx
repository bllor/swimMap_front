import styled from "styled-components";

const Header = () => {
  return (
    <Container>
      <Inner>
        <div>로고</div>
        {/* <div>☰</div> */}
      </Inner>
    </Container>
  );
};
export default Header;

const Inner = styled.div`
  width: 100%;
  height: 100%;
  padding: 32px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
`;

const Container = styled.div`
  width: 100%;
  height: 100%;
  position: sticky;
  top: 0px;
`;
