import type { ImageMetadata } from 'astro';

// Slate roofing projects
import cottageWingAfter from '../assets/photos/gallery/Slate-roofing-velux-windows-2019-after-1000x800.jpg';
import cottageElevationAfter from '../assets/photos/gallery/Slate-roofing-job-july-19-1000x800.jpg';
import cottageScaffoldBefore from '../assets/photos/homepage/Slate-roofing-velux-windows-2019-before.jpg';
import hippedSlateAfter from '../assets/photos/gallery/DS-ROOFING-2.jpg';
import hippedSlateBayDuring from '../assets/photos/gallery/DS-ROOFING-1.jpg';
import stoneHouseSlate from '../assets/photos/homepage/Slate-job-cover-2019.jpg';
import cumbrianStoneSlate from '../assets/photos/gallery/DS-ROOFING-5.jpg';
import solarIntegratedSlate from '../assets/photos/gallery/DS-ROOFING-6.jpg';

// Tiled & new roof projects
import greyTiledRoofBefore from '../assets/photos/projects/grey-tiled-roof/grey-tiled-roof-before.jpg';
import greyTiledRoofAfter from '../assets/photos/projects/grey-tiled-roof/grey-tiled-roof-after.jpg';
import hippedGreyTileBefore from '../assets/photos/projects/hipped-grey-tile/hipped-grey-tile-before.jpg';
import hippedGreyTileAfter from '../assets/photos/projects/hipped-grey-tile/hipped-grey-tile-after.jpg';
import terracottaReRoofBefore from '../assets/photos/homepage/AAA-New-pics-060516-111000x800.jpg';
import terracottaReRoofAfter from '../assets/photos/homepage/AAA-New-pics-060516-101000x800.jpg';
import charcoalTileAfter from '../assets/photos/gallery/AFTER-Gallery1000x800.jpg';
import charcoalTileDuring from '../assets/photos/homepage/At-work-2OPT-1000x800.jpg';
import terracottaHipMain from '../assets/photos/homepage/Before-and-after-3-OPT1000x800.jpg';
import terracottaHipValley from '../assets/photos/gallery/Before-and-after-2OPT1000x800.jpg';
import terracottaHipDuring from '../assets/photos/homepage/At-work-3OPT-1000x800.jpg';
import dualHipValleyComplete from '../assets/photos/homepage/Slider-complete-tile-job-800-x-400.jpg';

// Flat roof projects
import grpTwoTierFlat from '../assets/photos/gallery/Flat-roofingServices1000x800.jpg';
import grpStoneAbutmentFlat from '../assets/photos/gallery/AAA-new-roofing-pic-5.JPG';
import pluvitecTorchOnFelt from '../assets/photos/homepage/Felt-Flat-roofing-1000x600.jpg';
import flatRoofCodeLead from '../assets/photos/homepage/Slider-flat-roof-800-x400_1.jpg';

// Repairs, chimneys & leadwork projects
import chimneyStackBefore from '../assets/photos/homepage/Chimney-before1000x600.jpg';
import chimneyStackAfter from '../assets/photos/homepage/Chimney-after-1000x600.jpg';
import codeLeadHipParapet from '../assets/photos/gallery/DS-ROOFING-3.jpg';
import clayBayLeadFlashing from '../assets/photos/gallery/Tile-job-2019-1000x800.jpg';

// Roofline & cladding projects
import upvcCladdingGuttering from '../assets/photos/gallery/Fascias-and-cladding1000x800.jpg';
import gableDryVergeBargeboard from '../assets/photos/gallery/Gallery-pic-1000x800.jpg';
import eavesSoffitGuttering from '../assets/photos/homepage/UPVC-ROOFLINE-2000x1200.jpg';

export type ProjectCategory = 'slate' | 'tiled' | 'flat' | 'repairs' | 'roofline';

export type ProjectPhoto = {
  src: ImageMetadata;
  alt: string;
  caption: string;
  stage?: 'Completed' | 'Before' | 'During';
  shortLabel?: string;
  crop?: string;
};

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  serviceHref: string;
  serviceLabel: string;
  /**
   * Confirmed town or area only. Remains `null` until supplied by DS Roofing —
   * never render "TBC" or unconfirmed locations.
   */
  location: string | null;
  summary: string;
  highlights?: string[];
  featured?: boolean;
  homepageOrder?: number;
  /**
   * Present ONLY where both photographs show the exact same project from a matched angle.
   */
  beforeAfter?: {
    before: ProjectPhoto;
    after: ProjectPhoto;
  };
  photos: ProjectPhoto[];
};

export const projectFilters: { key: 'all' | ProjectCategory; label: string }[] = [
  { key: 'all', label: 'All projects' },
  { key: 'slate', label: 'Slate roofing' },
  { key: 'tiled', label: 'Tiled & new roofs' },
  { key: 'flat', label: 'Flat roofs' },
  { key: 'repairs', label: 'Repairs & leadwork' },
  { key: 'roofline', label: 'Roofline & cladding' },
];

export const projects: Project[] = [
  // ==================== FEATURED PROJECT (3 GROUPED JOB PHOTOS) ====================
  {
    id: 'slate-velux-cottage',
    title: 'Natural slate re-roof & twin roof windows',
    category: 'slate',
    categoryLabel: 'Slate Roofing',
    serviceHref: '/slate-roofing/',
    serviceLabel: 'Slate roofing',
    location: null,
    featured: true,
    summary:
      'Complete strip and natural slate roof replacement across a two-storey cottage, lower wing and pitched entrance porch, integrating twin roof windows, dry-fixed ridges and new half-round guttering.',
    highlights: [
      'Riven natural slate laid across main house, lower wing & porch',
      'Twin roof windows flashed cleanly into the lower slate pitch',
      'Dry-fixed ridges, gable dry verges & new rainwater guttering',
    ],
    photos: [
      {
        src: cottageWingAfter,
        alt: 'Completed natural slate roof wing with twin roof windows, dry ridge tiles, chimney stack and black half-round guttering',
        caption:
          'Completed lower wing finished in riven natural slate with twin integrated roof windows, chimney stack flashing and new guttering.',
        stage: 'Completed',
        shortLabel: 'Completed roof wing',
        crop: 'object-[center_28%]',
      },
      {
        src: cottageElevationAfter,
        alt: 'Completed front elevation showing natural slate main roof, twin roof windows and re-roofed pitched porch',
        caption:
          'Completed front elevation showing the main cottage slate slope, lower roof-window wing and pitched entrance porch.',
        stage: 'Completed',
        shortLabel: 'Full cottage elevation',
        crop: 'object-[center_22%]',
      },
      {
        src: cottageScaffoldBefore,
        alt: 'Full access scaffolding erected across the cottage elevations prior to stripping the old roof',
        caption:
          'Full access scaffolding erected across both elevations ahead of stripping the weathered roof covering.',
        stage: 'Before',
        shortLabel: 'Scaffold preparation',
        crop: 'object-[center_26%]',
      },
    ],
  },

  // ==================== TILED & NEW ROOFS (5 PROJECTS) ====================
  {
    id: 'grey-tiled-roof-renewal',
    title: 'Grey tiled roof renewal',
    category: 'tiled',
    categoryLabel: 'Tiled Roofing',
    serviceHref: '/tiled-roofing/',
    serviceLabel: 'Tiled roofing',
    location: null,
    homepageOrder: 3,
    summary:
      'Before and after a grey tiled roof renewal, showing the transformation from the weathered, moss-covered roof to the finished result.',
    beforeAfter: {
      before: {
        src: greyTiledRoofBefore,
        alt: 'Weathered, moss-covered roof tiles beneath dormer windows before renewal',
        caption:
          'Before: weathered, moss-covered roof tiles prior to renewal.',
        stage: 'Before',
        shortLabel: 'Before',
        crop: 'object-[center_27%]',
      },
      after: {
        src: greyTiledRoofAfter,
        alt: 'Finished grey tiled roof renewal beneath dormer windows',
        caption:
          'After: finished grey tiled roof renewal.',
        stage: 'Completed',
        shortLabel: 'After',
        crop: 'object-[center_18%]',
      },
    },
    photos: [
      {
        src: greyTiledRoofAfter,
        alt: 'Finished grey tiled roof renewal beneath dormer windows',
        caption:
          'After: finished grey tiled roof renewal.',
        stage: 'Completed',
        shortLabel: 'After',
        crop: 'object-[center_18%]',
      },
      {
        src: greyTiledRoofBefore,
        alt: 'Weathered, moss-covered roof tiles beneath dormer windows before renewal',
        caption:
          'Before: weathered, moss-covered roof tiles prior to renewal.',
        stage: 'Before',
        shortLabel: 'Before',
        crop: 'object-[center_27%]',
      },
    ],
  },
  {
    id: 'hipped-grey-tile-reroof',
    title: 'Hipped grey tile re-roof & dry hip ridge',
    category: 'tiled',
    categoryLabel: 'Tiled Roofing',
    serviceHref: '/tiled-roofing/',
    serviceLabel: 'Tiled roofing',
    location: null,
    homepageOrder: 4,
    summary:
      'Before and after a hipped roof renewal, replacing weathered tiles and mortar-bedded hips with flat grey interlocking tiles, mechanically fixed dry-hip capping and new lead chimney flashing.',
    beforeAfter: {
      before: {
        src: hippedGreyTileBefore,
        alt: 'Weathered hipped roof with aged tiles, mortar-bedded hip and stripped battens beside brick chimney',
        caption:
          'Before: weathered tiles, mortar-bedded hip ridge and stripped roof slope beside the brick chimney stack.',
        stage: 'Before',
        shortLabel: 'Before',
        crop: 'object-[center_8%]',
      },
      after: {
        src: hippedGreyTileAfter,
        alt: 'Completed hipped roof in flat grey interlocking tiles with mechanically fixed dry hip ridge and lead chimney flashing',
        caption:
          'After: finished flat grey interlocking tiles with mechanically fixed dry-hip capping and dressed lead chimney flashing.',
        stage: 'Completed',
        shortLabel: 'After',
        crop: 'object-[center_20%]',
      },
    },
    photos: [
      {
        src: hippedGreyTileAfter,
        alt: 'Completed hipped roof in flat grey interlocking tiles with mechanically fixed dry hip ridge and lead chimney flashing',
        caption:
          'After: finished flat grey interlocking tiles with mechanically fixed dry-hip capping and dressed lead chimney flashing.',
        stage: 'Completed',
        shortLabel: 'After',
        crop: 'object-[center_20%]',
      },
      {
        src: hippedGreyTileBefore,
        alt: 'Weathered hipped roof with aged tiles, mortar-bedded hip and stripped battens beside brick chimney',
        caption:
          'Before: weathered tiles, mortar-bedded hip ridge and stripped roof slope beside the brick chimney stack.',
        stage: 'Before',
        shortLabel: 'Before',
        crop: 'object-[center_8%]',
      },
    ],
  },
  {
    id: 'terracotta-tiled-reroof',
    title: 'Full tiled re-roof & lead chimney flashing',
    category: 'tiled',
    categoryLabel: 'Tiled Roofing',
    serviceHref: '/tiled-roofing/',
    serviceLabel: 'Tiled roofing',
    location: null,
    homepageOrder: 1,
    summary:
      'Moss-weathered, ageing concrete tiles stripped clear and replaced with a new interlocking terracotta tiled roof and freshly dressed code lead flashing around the brick chimney stack.',
    beforeAfter: {
      before: {
        src: terracottaReRoofBefore,
        alt: 'Moss-covered, weathered roof tiles and aged flashing around brick chimney stack before stripping',
        caption:
          'Before: weathered, moss-covered tiles and aged mortar/flashing around the chimney stack prior to stripping.',
        stage: 'Before',
        shortLabel: 'Before strip',
        crop: 'object-center',
      },
      after: {
        src: terracottaReRoofAfter,
        alt: 'Completed interlocking terracotta tiled roof slope with freshly dressed lead chimney apron and step flashing',
        caption:
          'Completed: new interlocking terracotta roof tiles laid cleanly with dressed code lead apron and step flashing.',
        stage: 'Completed',
        shortLabel: 'Completed roof',
        crop: 'object-center',
      },
    },
    photos: [
      {
        src: terracottaReRoofAfter,
        alt: 'Completed interlocking terracotta tiled roof slope with freshly dressed lead chimney apron and step flashing',
        caption:
          'Completed interlocking terracotta roof tiles laid cleanly with dressed code lead apron and step flashing.',
        stage: 'Completed',
        shortLabel: 'After',
        crop: 'object-center',
      },
      {
        src: terracottaReRoofBefore,
        alt: 'Moss-covered, weathered roof tiles and aged flashing around brick chimney stack before stripping',
        caption:
          'Weathered, moss-covered concrete tiles around the brick chimney stack prior to stripping back.',
        stage: 'Before',
        shortLabel: 'Before',
        crop: 'object-center',
      },
    ],
  },
  {
    id: 'charcoal-tile-dry-ridge',
    title: 'Charcoal concrete tile re-roof & dry ridge',
    category: 'tiled',
    categoryLabel: 'New & Tiled Roofs',
    serviceHref: '/new-roofs/',
    serviceLabel: 'New roofs & re-roofs',
    location: null,
    summary:
      'Complete pitched roof stripped back, felted in breathable Roofshield membrane over treated battens, and finished in charcoal interlocking tiles with a mechanically clamped dry ridge.',
    photos: [
      {
        src: charcoalTileAfter,
        alt: 'Completed charcoal interlocking concrete tiled roof with mechanically fixed dry-ridge system and soil vent flashing',
        caption:
          'Completed charcoal interlocking tile slopes secured along the apex with a ventilated mechanical dry-ridge system.',
        stage: 'Completed',
        shortLabel: 'Completed roof',
        crop: 'object-[center_38%]',
      },
      {
        src: charcoalTileDuring,
        alt: 'New charcoal interlocking tiles being coursed across treated timber battens and green Roofshield breathable membrane',
        caption:
          'During installation: charcoal tiles set out over treated timber battens and Proctor Roofshield breathable membrane.',
        stage: 'During',
        shortLabel: 'Membrane & coursing',
        crop: 'object-center',
      },
    ],
  },
  {
    id: 'terracotta-hip-valley-reroof',
    title: 'Dual-hipped terracotta re-roof & valley renewal',
    category: 'tiled',
    categoryLabel: 'Tiled Roofing',
    serviceHref: '/tiled-roofing/',
    serviceLabel: 'Tiled roofing',
    location: null,
    summary:
      'Multi-slope hipped roof stripped, lined in breathable membrane and re-tiled in terracotta double-roll tiles with a new valley trough and mechanical dry-hip fixings.',
    photos: [
      {
        src: terracottaHipMain,
        alt: 'Completed terracotta tiled hipped roof with mechanically secured hip ridge leading to brick chimney stack',
        caption:
          'Completed main hip line secured with mechanical dry-hip clips and neat leadwork around the brick chimney.',
        stage: 'Completed',
        shortLabel: 'Main hip line',
        crop: 'object-[center_36%]',
      },
      {
        src: terracottaHipValley,
        alt: 'Twin terracotta tiled hip slopes and central valley trough finished with mechanical dry-hip fixings',
        caption:
          'Intersecting hip slopes and renewed central valley trough draining cleanly to the eaves gutter.',
        stage: 'Completed',
        shortLabel: 'Twin hips & valley',
        crop: 'object-[center_35%]',
      },
      {
        src: terracottaHipDuring,
        alt: 'Green Roofshield breathable membrane, treated hip battens and stacked terracotta tiles during re-roofing',
        caption:
          'During works: breathable underlay, hip battens and stacked new terracotta tiles prepared on the slope.',
        stage: 'During',
        shortLabel: 'Underlay & battens',
        crop: 'object-center',
      },
    ],
  },
  {
    id: 'dual-hip-slate-effect-tile',
    title: 'Low-profile dual-hip roof & central valley',
    category: 'tiled',
    categoryLabel: 'New & Tiled Roofs',
    serviceHref: '/new-roofs/',
    serviceLabel: 'New roofs & re-roofs',
    location: null,
    summary:
      'Twin hipped roof elevations finished in smooth dark slate-effect tiles with mechanically fixed hip ridges and a wide central valley gutter.',
    photos: [
      {
        src: dualHipValleyComplete,
        alt: 'Completed dual-hipped dark low-profile tiled roof with dry-fix hip ridges and central valley',
        caption:
          'Completed twin hipped roof slopes meeting cleanly along a renewed central valley lining.',
        stage: 'Completed',
        crop: 'object-center',
      },
    ],
  },

  // ==================== REPAIRS & LEADWORK (3 PROJECTS) ====================
  {
    id: 'chimney-stack-rebuild',
    title: 'Chimney stack brickwork rebuild & coping',
    category: 'repairs',
    categoryLabel: 'Repairs & Leadwork',
    serviceHref: '/roof-repairs/',
    serviceLabel: 'Roof repairs',
    location: null,
    homepageOrder: 2,
    summary:
      'Crumbling, frost-damaged upper chimney brickwork taken down safely from scaffold access, rebuilt in matching brick courses and sealed with a weather-tight mortar coping.',
    beforeAfter: {
      before: {
        src: chimneyStackBefore,
        alt: 'Spalled and crumbling upper brickwork courses on a brick chimney stack before rebuilding',
        caption:
          'Before: heavily spalled upper brick courses and deteriorated mortar cap prior to taking down.',
        stage: 'Before',
        shortLabel: 'Before rebuild',
        crop: 'object-center',
      },
      after: {
        src: chimneyStackAfter,
        alt: 'Rebuilt upper chimney stack brickwork with neat mortar joints and weather-tight coping',
        caption:
          'Completed: upper courses rebuilt cleanly in new brick and finished with a weatherproof mortar cap.',
        stage: 'Completed',
        shortLabel: 'Completed stack',
        crop: 'object-[center_35%]',
      },
    },
    photos: [
      {
        src: chimneyStackAfter,
        alt: 'Rebuilt upper chimney stack brickwork with neat mortar joints and weather-tight coping',
        caption:
          'Upper chimney courses rebuilt cleanly in new brick and sealed on top with a weather-tight mortar coping.',
        stage: 'Completed',
        shortLabel: 'After',
        crop: 'object-[center_35%]',
      },
      {
        src: chimneyStackBefore,
        alt: 'Spalled and crumbling upper brickwork courses on a brick chimney stack before rebuilding',
        caption:
          'Deteriorated upper brickwork and broken mortar capping inspected from scaffold access before rebuilding.',
        stage: 'Before',
        shortLabel: 'Before',
        crop: 'object-center',
      },
    ],
  },
  {
    id: 'code-lead-hip-parapet',
    title: 'Hand-dressed lead hip roll & parapet flashing',
    category: 'repairs',
    categoryLabel: 'Repairs & Leadwork',
    serviceHref: '/roof-repairs/',
    serviceLabel: 'Roof repairs',
    location: null,
    summary:
      'Code lead hip roll, head apron and stepped brickwork flashings dressed neatly over natural slate courses below a coped brick parapet.',
    photos: [
      {
        src: codeLeadHipParapet,
        alt: 'Hand-dressed code lead hip roll, head apron and stepped brickwork flashing over natural slate roof',
        caption:
          'Hand-dressed code lead hip roll and stepped brickwork flashing weathered tightly over natural slate.',
        stage: 'Completed',
        crop: 'object-[center_38%]',
      },
    ],
  },
  {
    id: 'clay-bay-lead-flashing',
    title: 'Plain clay bay roof & dressed lead hip roll',
    category: 'repairs',
    categoryLabel: 'Repairs & Leadwork',
    serviceHref: '/roof-repairs/',
    serviceLabel: 'Roof repairs',
    location: null,
    summary:
      'Bay window roof retiled in traditional plain clay tiles on scaffold access, finished with a hand-dressed lead hip roll, top apron and stepped wall flashing.',
    photos: [
      {
        src: clayBayLeadFlashing,
        alt: 'Plain clay tiled bay window roof with hand-dressed code lead hip roll and stepped brickwork flashing',
        caption:
          'Completed plain clay bay tiling paired with hand-dressed lead hip roll and stepped brickwork flashing.',
        stage: 'Completed',
        crop: 'object-[center_45%]',
      },
    ],
  },

  // ==================== FLAT ROOFS (4 PROJECTS) ====================
  {
    id: 'grp-fibreglass-extension',
    title: 'Two-tier seamless GRP fibreglass flat roof',
    category: 'flat',
    categoryLabel: 'Flat Roofs',
    serviceHref: '/flat-roofs/',
    serviceLabel: 'Flat roofs',
    location: null,
    summary:
      'Joint-free grey GRP glass-fibre laminate installed across upper and lower flat roof levels with preformed drip trims and stepped lead flashing into the house brickwork.',
    photos: [
      {
        src: grpTwoTierFlat,
        alt: 'Completed two-tier seamless grey GRP fibreglass flat roof with preformed drip trims and brickwork flashing',
        caption:
          'Completed upper and lower GRP fibreglass decks with neat step detail and brickwork abutment flashing.',
        stage: 'Completed',
        crop: 'object-[center_45%]',
      },
    ],
  },
  {
    id: 'grp-stone-abutment-flat-roof',
    title: 'Seamless GRP flat roof against stone walls',
    category: 'flat',
    categoryLabel: 'Flat Roofs',
    serviceHref: '/flat-roofs/',
    serviceLabel: 'Flat roofs',
    location: null,
    summary:
      'Replacement GRP fibreglass flat roof deck top-coated in slate grey with raised perimeter upstands weathered cleanly against traditional stone walls and pitched slate.',
    photos: [
      {
        src: grpStoneAbutmentFlat,
        alt: 'Freshly top-coated grey GRP fibreglass flat roof with raised perimeter upstands against traditional stone walls',
        caption:
          'Seamless grey GRP fibreglass surface and raised upstand trims sealed cleanly against stone masonry.',
        stage: 'Completed',
        crop: 'object-center',
      },
    ],
  },
  {
    id: 'torch-on-felt-flat-roof',
    title: 'Multi-layer Pluvitec torch-on felt flat roof',
    category: 'flat',
    categoryLabel: 'Flat Roofs',
    serviceHref: '/flat-roofs/',
    serviceLabel: 'Flat roofs',
    location: null,
    summary:
      'Reinforced SBS bitumen underlay and mineral-surfaced Pluvitec cap sheet heat-bonded cleanly across full lap joints for durable flat roof weatherproofing.',
    photos: [
      {
        src: pluvitecTorchOnFelt,
        alt: 'Multi-layer Pluvitec mineral-surfaced torch-on felt cap sheet being heat-bonded over bitumen underlay',
        caption:
          'Mineral-surfaced Pluvitec torch-on cap sheet bonded cleanly with consistent heat-sealed laps.',
        stage: 'During',
        crop: 'object-center',
      },
    ],
  },
  {
    id: 'flat-roof-lead-abutment',
    title: 'Mineral flat roof & stepped code lead flashing',
    category: 'flat',
    categoryLabel: 'Flat Roofs',
    serviceHref: '/flat-roofs/',
    serviceLabel: 'Flat roofs',
    location: null,
    summary:
      'Grey mineral-finished flat roof covering detailed along a long brick wall abutment with neatly chased and dressed code lead cover flashing.',
    photos: [
      {
        src: flatRoofCodeLead,
        alt: 'Mineral-surfaced flat roof junction finished with continuous dressed code lead flashing along a brick wall',
        caption:
          'Continuous code lead cover flashing dressed cleanly over the flat roof upstand along the brickwork.',
        stage: 'Completed',
        crop: 'object-[center_52%]',
      },
    ],
  },

  // ==================== REMAINING SLATE GRID PROJECTS (4 PROJECTS) ====================
  {
    id: 'hipped-reclaimed-slate-reroof',
    title: 'Hipped natural slate re-roof & bay gable',
    category: 'slate',
    categoryLabel: 'Slate Roofing',
    serviceHref: '/slate-roofing/',
    serviceLabel: 'Slate roofing',
    location: null,
    summary:
      'Full residential slate renewal across hipped roof slopes and a front gable bay, combining multi-tone natural slates with mechanically fixed hip and ridge capping.',
    photos: [
      {
        src: hippedSlateAfter,
        alt: 'Completed multi-tone natural slate hipped roof with mechanically fixed dark ridge capping',
        caption:
          'Completed hipped natural slate courses meeting cleanly along a mechanically fixed dry hip ridge.',
        stage: 'Completed',
        shortLabel: 'Completed hipped roof',
        crop: 'object-[center_30%]',
      },
      {
        src: hippedSlateBayDuring,
        alt: 'Semi-detached house on full access scaffolding during natural slate re-roofing across main slope and front gable bay',
        caption:
          'Front elevation and feature gable bay on full scaffold access during the slate renewal.',
        stage: 'During',
        shortLabel: 'Front elevation & bay',
        crop: 'object-[center_24%]',
      },
    ],
  },
  {
    id: 'stone-house-slate-replacement',
    title: 'Multi-pitch stone house slate roof & skylights',
    category: 'slate',
    categoryLabel: 'Slate Roofing',
    serviceHref: '/new-roofs/',
    serviceLabel: 'New roofs & re-roofs',
    location: null,
    summary:
      'Natural slate roof replacement across intersecting stone gables and lower roof slopes, detailed with conservation skylights, lead valleys and brick chimney flashings.',
    photos: [
      {
        src: stoneHouseSlate,
        alt: 'Completed multi-pitch natural slate roof on a traditional stone house with skylights, lead valleys and brick chimneys',
        caption:
          'Intersecting natural slate slopes, skylights, lead valleys and chimney flashings on a stone property.',
        stage: 'Completed',
        crop: 'object-[center_45%]',
      },
    ],
  },
  {
    id: 'cumbrian-diminishing-slate',
    title: 'Diminishing-course traditional Cumbrian slate',
    category: 'slate',
    categoryLabel: 'Slate Roofing',
    serviceHref: '/slate-roofing/',
    serviceLabel: 'Slate roofing',
    location: null,
    summary:
      'Heavy-textured green and grey stone slates laid in traditional diminishing courses from eaves to ridge beside a dressed stone chimney stack.',
    photos: [
      {
        src: cumbrianStoneSlate,
        alt: 'Traditional diminishing-course green and grey Cumbrian stone slate roof beside a stone chimney stack',
        caption:
          'Traditional weathered stone slate courses graded from larger eaves slates up to finer ridge courses.',
        stage: 'Completed',
        crop: 'object-center',
      },
    ],
  },
  {
    id: 'in-roof-solar-slate',
    title: 'In-roof solar array integrated into natural slate',
    category: 'slate',
    categoryLabel: 'Slate Roofing',
    serviceHref: '/slate-roofing/',
    serviceLabel: 'Slate roofing',
    location: null,
    summary:
      'Flush in-roof solar PV panels mounted directly onto breathable membrane and battens, framed with weather-tight perimeter flashings and natural slate courses.',
    photos: [
      {
        src: solarIntegratedSlate,
        alt: 'Flush in-roof solar PV array integrated neatly with surrounding natural slate courses and breathable membrane',
        caption:
          'Low-profile in-roof solar array flashed cleanly into the surrounding natural slate courses.',
        stage: 'During',
        crop: 'object-center',
      },
    ],
  },

  // ==================== ROOFLINE & CLADDING (3 PROJECTS) ====================
  {
    id: 'upvc-cladding-guttering',
    title: 'White uPVC shiplap gable cladding & guttering',
    category: 'roofline',
    categoryLabel: 'Roofline & Cladding',
    serviceHref: '/roofline/',
    serviceLabel: 'Roofline & cladding',
    location: null,
    summary:
      'Weatherproof white shiplap uPVC exterior cladding, solid fascia boards and black half-round rainwater guttering installed neatly along a brick extension gable.',
    photos: [
      {
        src: upvcCladdingGuttering,
        alt: 'Completed white shiplap uPVC gable cladding, white fascia board and black half-round guttering on a brick extension',
        caption:
          'Crisp white uPVC shiplap gable cladding paired with new fascia boarding and black rainwater guttering.',
        stage: 'Completed',
        crop: 'object-[center_26%]',
      },
    ],
  },
  {
    id: 'gable-bargeboards-dry-verge',
    title: 'uPVC gable bargeboards & interlocking dry verge',
    category: 'roofline',
    categoryLabel: 'Roofline & Cladding',
    serviceHref: '/roofline/',
    serviceLabel: 'Roofline & cladding',
    location: null,
    summary:
      'Full-replacement white uPVC gable bargeboards and soffits finished with mortar-free charcoal interlocking dry verge caps and apex end cap.',
    photos: [
      {
        src: gableDryVergeBargeboard,
        alt: 'White uPVC gable bargeboards and soffits topped with charcoal interlocking dry verge caps and ridge end cap',
        caption:
          'Interlocking charcoal dry verge units locking each gable tile course neatly over white uPVC bargeboards.',
        stage: 'Completed',
        crop: 'object-[center_35%]',
      },
    ],
  },
  {
    id: 'eaves-soffit-guttering',
    title: 'Tongue-and-groove uPVC soffits, fascias & guttering',
    category: 'roofline',
    categoryLabel: 'Roofline & Cladding',
    serviceHref: '/roofline/',
    serviceLabel: 'Roofline & cladding',
    location: null,
    summary:
      'Rotten eaves timber stripped back and replaced with tongue-and-groove white uPVC soffit boarding, full-thickness fascia boards and closely bracketed half-round guttering.',
    photos: [
      {
        src: eavesSoffitGuttering,
        alt: 'Underside view of new white tongue-and-groove uPVC soffit, fascia board and black half-round guttering with close support brackets',
        caption:
          'Completed uPVC eaves replacement with tongue-and-groove soffit, solid fascia and closely spaced gutter brackets.',
        stage: 'Completed',
        crop: 'object-center',
      },
    ],
  },
];

export const featuredProject: Project = projects.find((p) => p.featured)!;

export const gridProjects: Project[] = projects.filter((p) => !p.featured);

export const homepageProjects: Project[] = projects
  .filter((p) => typeof p.homepageOrder === 'number')
  .sort((a, b) => (a.homepageOrder ?? 99) - (b.homepageOrder ?? 99));
