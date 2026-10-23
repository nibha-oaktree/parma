import { photos } from "./content";
import { published } from "./cms-server";
export async function publicResidences() {
  return (await published("residences")).map(({ id, data }) => ({
    slug: id,
    name: String(data.name),
    description: String(data.description),
    image: String(data.image || photos.cabin),
    bedrooms: data.bedrooms === "" ? "To be confirmed" : String(data.bedrooms),
    bathrooms:
      data.bathrooms === "" ? "To be confirmed" : String(data.bathrooms),
    capacity: data.capacity === "" ? "To be confirmed" : String(data.capacity),
    amenities: String(
      data.amenities || "House-specific amenities to be confirmed",
    ),
    minimumStay: String(data.minimumStay || "To be confirmed"),
    price: String(data.price || "Available on inquiry"),
    availability: [
      data.shortTerm ? "Short-term inquiries welcome" : "",
      data.longTerm ? "Long-term inquiries welcome" : "",
    ]
      .filter(Boolean)
      .join(" · "),
    shortTerm: !!data.shortTerm,
    longTerm: !!data.longTerm,
    gallery: Array.isArray(data.gallery) ? data.gallery : [],
  }));
}
