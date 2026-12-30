export function CottagePhoto({ hero = false }: { hero?: boolean }) {
  return (
    <img
      src="/_review/the-cottage.jpg"
      alt="The Cottage, with a covered porch and red steps, among autumn trees."
      width={1600}
      height={900}
      loading={hero ? "eager" : "lazy"}
      fetchPriority={hero ? "high" : "auto"}
    />
  );
}
