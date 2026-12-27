export default function Dither({ photo }: { photo: string }) {
  return (
    <div className="backdrop" aria-hidden>
      {photo && (
        <>
          <img className="photo-fill" src={photo} alt="" />
          <img src={photo} alt="" />
        </>
      )}
    </div>
  );
}
