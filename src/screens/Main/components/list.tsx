import styled from "styled-components";
import StarRating from "../../components/StarRating";
interface ListProps {
  name: string;
  data: any;
}
const List = ({ name, data }: ListProps) => {
  return (
    <Container>
      <Header>
        <div>{name}</div>
        <div>{">"}</div>
      </Header>
      <ListContainer>
        {data &&
          data.map((value: any) => (
            <>
              <ListHeader>
                <div>{value.name}</div>
                <div>
                  <StarRating rating={value.rate}></StarRating>
                </div>
              </ListHeader>
              {value["review"] &&
                value["review"].map((v: any) => (
                  <ListContent>
                    <WriterInfo>
                      <div>{v.name}</div>
                      <div>{v.date}</div>
                    </WriterInfo>
                    <Review>{v.comment}</Review>
                  </ListContent>
                ))}
            </>
          ))}
      </ListContainer>
    </Container>
  );
};
export default List;

const Review = styled.div`
  text-align: inherit;
`;

const WriterInfo = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
`;

const ListContent = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const ListHeader = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const ListContainer = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Header = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
`;

const Container = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;
