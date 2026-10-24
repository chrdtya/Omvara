import type { Img } from "@/types";
import { unsplash } from "@/lib/utils";

/**
 * Central image library (Unsplash, verified to load).
 * All images are illustrative stock photography — not OMVARA project photos.
 * Swap the ids here for real project photography when available.
 */
const img = (id: string, alt: string): Img => ({ src: unsplash(id), alt });

export const images = {
  heroHouse: img("photo-1600585154340-be6161a56a0c", "Contemporary two-storey house at dusk with warm interior light and a mature tree"),
  tropicalPoolHouse: img("photo-1613490493576-7fde63acd811", "White tropical house with timber soffit overlooking a long swimming pool"),
  poolTerrace: img("photo-1582268611958-ebfd161ef9cf", "Single-storey residence with glass doors opening onto a pool terrace"),
  glassStair: img("photo-1600573472550-8090b5e0745e", "Open-plan interior with floating stair and full-height glazing to the pool"),
  warmLiving: img("photo-1618221195710-dd6b41faaea6", "Warm living room with natural textures, low furniture and a long clerestory window"),
  treeHouse: img("photo-1600607688969-a5bfcd646154", "Dark-clad modern house set behind a large tree and lawn"),
  timberFacade: img("photo-1600566753190-17f0baa2a6c3", "House facade combining timber cladding, glass and black metal"),
  livingStair: img("photo-1600566753086-00f18fb6b3ea", "Double-height living space with timber stair and tall windows"),
  livingTimberWall: img("photo-1600607687939-ce8a6c25118c", "Living area with a timber feature wall and floor-to-ceiling sliding doors"),
  officeGlass: img("photo-1497366811353-6870744d04b2", "Office floor with exposed concrete ceiling and continuous glazing"),
  officeCorridor: img("photo-1497366216548-37526070297c", "Minimal office corridor with dark joinery and polished concrete floor"),
  whiteArchitecture: img("photo-1487958449943-2429e8be8625", "Sculptural white building against a pale sky"),
  cafeInterior: img("photo-1554118811-1e0d58224f24", "Café interior with layered seating, plants and warm pendant lights"),
  dining: img("photo-1617806118233-18e1de247200", "Bright dining room with green upholstered chairs and a round pendant"),
  resortPool: img("photo-1520250497591-112f2f40a3f4", "Tropical resort pool framed by palms and limestone hills"),
  resortDeck: img("photo-1566073771259-6a8506099945", "Timber resort pavilion with loungers beside a curved pool"),
  hotelNight: img("photo-1571896349842-33c89424de2d", "Hospitality pool and terrace lit at blue hour"),
  bedroom: img("photo-1600607687644-c7171b42498f", "Calm bedroom with black-framed glazing and soft grey linen"),
  bathroom: img("photo-1600566752355-35792bedcfea", "Bathroom with freestanding tub, concrete-toned walls and a high window"),
  kitchen: img("photo-1556912173-3bb406ef7e77", "White kitchen with stone worktops and open shelving"),
  facadeDetail: img("photo-1600585154526-990dced4db0d", "Facade detail of vertical louvres, dark panels and timber"),
  claddedHouse: img("photo-1600047509807-ba8f99d2cdde", "Residence with a timber-clad volume over a white base"),
  drawing: img("photo-1503387762-592deb58ef4e", "Architect drafting plans by hand on a large drawing table"),
  siteAerial: img("photo-1541888946425-d81bb19240f5", "Construction team reviewing reinforcement work on site from above"),
  siteWork: img("photo-1504307651254-35680f356dfd", "Site crew placing reinforcement on a concrete slab"),
};
