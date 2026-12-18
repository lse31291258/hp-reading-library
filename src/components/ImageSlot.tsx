// 이미지 자리: src가 있으면 이미지, 없으면 "이미지 자리" 상자를 보여 줍니다.
import Image from "next/image";

export default function ImageSlot({ src, alt = "", className = "", ratio = "aspect-[4/3]" }: { src?: string; alt?: string; className?: string; ratio?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-xl bg-mist ${ratio} ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
      ) : (
        <div className="absolute inset-0 grid place-items-center border-2 border-dashed border-line text-sm text-ink/40">
          이미지 자리
        </div>
      )}
    </div>
  );
}
