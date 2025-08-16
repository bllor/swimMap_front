import styled from "styled-components";

const BottomNav = () => {
  return (
    <Container>
      <Inner>
        <Tab>
          <img src="https://img.icons8.com/windows/24/home.png" alt="" />
          <div>홈</div>
        </Tab>
        <Tab>
          <img src="https://img.icons8.com/ios/24/search-bar.png" alt=""></img>
          <div>수영장 검색</div>
        </Tab>
        <Tab>
          <img src="https://img.icons8.com/ios/24/marker--v1.png" alt=""></img>
          <div>방문한 수영장</div>
        </Tab>
        <Tab>
          <img
            src="https://img.icons8.com/material-sharp/24/user.png"
            alt=""
          ></img>
          <div>마이 페이지</div>
        </Tab>
      </Inner>
    </Container>
  );
};

export default BottomNav;

const Tab = styled.div`
  width: 100%;
  /* height: 50px; */
  color: #222;
  font-size: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  justify-content: center;
  align-items: center;
  padding: 16px;
`;

const Inner = styled.div`
  width: 100%;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
`;

const Container = styled.div`
  max-width: 900px;
  width: 100%;
  margin: 0 auto;
  position: fixed;
  bottom: 0;
  border-top: 1px solid rgb(235, 235, 235);
  box-shadow: rgba(0, 0, 0, 0.03) 0px -1px 0px;
  background: rgb(255, 255, 255);
`;

//#339AF0
//https://icons8.kr/icons/set/check-list 아이콘 사이트
