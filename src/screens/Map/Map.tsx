import { useEffect } from "react";
import styled from "styled-components";
declare global {
  interface Window {
    kakao: any;
  }
}
const Map = () => {
  useEffect(() => {
    if (window.kakao && window.kakao.maps) {
      const container = document.getElementById("map");
      const options = {
        center: new window.kakao.maps.LatLng(37.4640137, 127.0361695),
        // draggable: false,
        level: 3,
      };
      // 지도 생성
      let map = new window.kakao.maps.Map(container, options);

      // 마커 추가 (옵션)
      var marker = new window.kakao.maps.Marker({
        position: new window.kakao.maps.LatLng(37.4640137, 127.0361695),
        map: map,
      });
      // 마커가 지도 위에 표시되도록 설정합니다
      marker.setMap(map);

      //       var iwContent = `
      //   <div style="
      //     width: 100%;
      //     padding: 10px;
      //     font-size: 14px;
      //     white-space: nowrap;
      //     border-radius: 10px;
      //   ">
      //     ${courtInfo.address}
      //   </div>`;
      //       var iwPosition = new window.kakao.maps.LatLng(
      //         37.4640137,
      //         127.0361695
      //       ); //인포윈도우 표시 위치입니다

      //       // 인포윈도우를 생성합니다
      //       var infowindow = new window.kakao.maps.InfoWindow({
      //         position: iwPosition,
      //         content: iwContent,
      //       });

      //       // 마커 위에 인포윈도우를 표시합니다. 두번째 파라미터인 marker를 넣어주지 않으면 지도 위에 표시됩니다
      //       infowindow.open(map, marker);
    }
  }, []);

  return (
    <Container>
      <MapContainer id="map"></MapContainer>
    </Container>
  );
};
export default Map;

const MapContainer = styled.div`
  width: 100%;
  height: 500px;
`;

const Container = styled.div`
  width: 100%;
  height: 100%;
`;
