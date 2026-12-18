// 장소로 배우는 영어 — 원본 /campus: 검색줄 + 왼쪽 지도 / 오른쪽 목록
import type { Metadata } from "next";
import SubVisual from "@/components/SubVisual";
import PlaceMap from "./PlaceMap";

export const metadata: Metadata = { title: "Map" };

export default function MapPage() {
  return (
    <>
      <SubVisual title="Map" sub="[장소별 영어 표현 안내 한 줄]" />
      <section className="py-16">
        <div className="container-site"><PlaceMap /></div>
      </section>
    </>
  );
}
