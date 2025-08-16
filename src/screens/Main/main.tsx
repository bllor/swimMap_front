import styled from "styled-components";
import Header from "../components/Header";
import BottomNav from "../components/BottomNav";
import { main_data } from "../../dummy_data";
import { useEffect, useState } from "react";
import List from "./components/list";
const Main = () => {
  const [famousData, setFamousData] = useState<any>();
  const [reviewData, setReviewData] = useState<any>();
  useEffect(() => {
    setFamousData(main_data.famous);
    setReviewData(main_data.wellReviewed);
  }, []);
  return (
    <Container>
      <Header />
      <Inner>
        <Banner>수영지도 이용하는 방법</Banner>
        <TabBoxWrapper>
          <TabBox>
            <img
              src="https://img.icons8.com/ios/40/search-bar.png"
              alt=""
            ></img>

            <div>검색해서 보기</div>
          </TabBox>
          <TabBox
            onClick={() => {
              window.location.href = "/map";
            }}
          >
            <img src="https://img.icons8.com/ios/40/map--v1.png" alt=""></img>
            <div>지도로 보기</div>
          </TabBox>
        </TabBoxWrapper>
        <ListWrapper>
          <List name={"후기가 많은 수영장"} data={famousData}></List>
          <List name={"평점이 높은 수영장"} data={reviewData}></List>
        </ListWrapper>
      </Inner>
      <BottomNav></BottomNav>
    </Container>
  );
};
export default Main;

const ListWrapper = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const Banner = styled.div`
  width: 100%;
  height: 200px;
  background-color: skyblue;
`;

const TabBox = styled.div`
  width: 100%;
  min-height: 50px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border: 1px solid black;
  border-radius: 16px;
`;

const TabBoxWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  gap: 8px;
`;

const Inner = styled.div`
  width: 100%;
  height: 100%;
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 32px;
`;

const Container = styled.div`
  width: 100%;
  height: 100%;
  background-color: #fff;
  /* box-shadow: 0 0 20px #82828226; */
`;
