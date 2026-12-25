import type { StaticImageData } from "next/image";
import arboristClimberRope from "@/public/images/arborist-climber-rope.jpg";
import arboristOrangeHelmetPruning from "@/public/images/arborist-orange-helmet-pruning.jpg";
import climberPortraitHelmet from "@/public/images/climber-portrait-helmet.jpg";
import surgeonInOakChainsaw from "@/public/images/surgeon-in-oak-chainsaw.jpg";
import streetPollardBrickTerrace from "@/public/images/street-pollard-brick-terrace.jpg";
import cherryPickerRedBrick from "@/public/images/cherry-picker-red-brick.jpg";
import stumpGrinderOperator from "@/public/images/stump-grinder-operator.jpg";
import canopyWorkAboveRoof from "@/public/images/canopy-work-above-roof.jpg";
import climberHiVisRigging from "@/public/images/climber-hi-vis-rigging.jpg";
import crownCutBlueSky from "@/public/images/crown-cut-blue-sky.jpg";
import matureTreeBrickHouse from "@/public/images/mature-tree-brick-house.jpg";
import arboristFellingCut from "@/public/images/arborist-felling-cut.jpg";
import platformTreeReduction from "@/public/images/platform-tree-reduction.jpg";
import cutTimberStack from "@/public/images/cut-timber-stack.jpg";
import hingeCutStump from "@/public/images/hinge-cut-stump.jpg";
import formalHedgeTrimming from "@/public/images/formal-hedge-trimming.jpg";
import hedgeTrimmerTopiary from "@/public/images/hedge-trimmer-topiary.jpg";
import uprootedTreeBuilding from "@/public/images/uprooted-tree-building.jpg";
import fallenTreePath from "@/public/images/fallen-tree-path.jpg";
import manorHouseGoldenLight from "@/public/images/manor-house-golden-light.jpg";
import stoneHouseTallHedge from "@/public/images/stone-house-tall-hedge.jpg";
import brickCottageLawn from "@/public/images/brick-cottage-lawn.jpg";
import oakCanopyLookingUp from "@/public/images/oak-canopy-looking-up.jpg";
import openGrownOakMeadow from "@/public/images/open-grown-oak-meadow.jpg";
import mistyParklandOak from "@/public/images/misty-parkland-oak.jpg";
import oakLeavesLowSun from "@/public/images/oak-leaves-low-sun.jpg";
import filmClimb from "@/public/images/film-climb.jpg";
import filmCut from "@/public/images/film-cut.jpg";
import filmRigging from "@/public/images/film-rigging.jpg";
import filmCrane from "@/public/images/film-crane.jpg";
import filmLowering from "@/public/images/film-lowering.jpg";
import filmChipper from "@/public/images/film-chipper.jpg";
import filmStump from "@/public/images/film-stump.jpg";
import filmRestored from "@/public/images/film-restored.jpg";
import filmBefore from "@/public/images/film-before.jpg";
import filmAfter from "@/public/images/film-after.jpg";

export type Photo = { src: StaticImageData; alt: string; position: string };

/** Film stills come from the hero film. Everything else is Unsplash: see CREDITS.md. */
export const photos = {
  arboristClimberRope: { src: arboristClimberRope, alt: "Arborist in a safety helmet working high in a tree on climbing ropes", position: "50% 25%" },
  arboristOrangeHelmetPruning: { src: arboristOrangeHelmetPruning, alt: "Harnessed arborist reaching along a limb to make a pruning cut", position: "50% 35%" },
  climberPortraitHelmet: { src: climberPortraitHelmet, alt: "Climbing arborist in helmet and eye protection checking a rope", position: "50% 30%" },
  surgeonInOakChainsaw: { src: surgeonInOakChainsaw, alt: "Tree surgeon seated in the crown of a mature tree with a chainsaw", position: "50% 40%" },
  streetPollardBrickTerrace: { src: streetPollardBrickTerrace, alt: "Tree surgeon pollarding a street tree beside a brick terrace", position: "50% 45%" },
  cherryPickerRedBrick: { src: cherryPickerRedBrick, alt: "Crew member in a raised platform pruning street trees by red-brick buildings", position: "50% 45%" },
  stumpGrinderOperator: { src: stumpGrinderOperator, alt: "Operator guiding a stump grinder along a garden fence", position: "55% 50%" },
  canopyWorkAboveRoof: { src: canopyWorkAboveRoof, alt: "Arborist working through a broad sunlit canopy above a roof", position: "50% 50%" },
  climberHiVisRigging: { src: climberHiVisRigging, alt: "Climber in high-visibility clothing descending through a tree on ropes", position: "55% 45%" },
  crownCutBlueSky: { src: crownCutBlueSky, alt: "Roped arborist cutting an upper limb against a clear blue sky", position: "50% 45%" },
  matureTreeBrickHouse: { src: matureTreeBrickHouse, alt: "Mature tree spreading over a brick house, with a climber in its crown", position: "50% 40%" },
  arboristFellingCut: { src: arboristFellingCut, alt: "Arborist in helmet and harness making a chainsaw cut at the base of a large trunk", position: "45% 50%" },
  platformTreeReduction: { src: platformTreeReduction, alt: "Tree surgeon reducing a large tree from an access platform", position: "50% 55%" },
  cutTimberStack: { src: cutTimberStack, alt: "Stacked round timber with freshly cut ends", position: "50% 50%" },
  hingeCutStump: { src: hingeCutStump, alt: "Freshly cut stump in woodland leaf litter", position: "55% 60%" },
  formalHedgeTrimming: { src: formalHedgeTrimming, alt: "Gardener trimming the top of a tall formal hedge", position: "50% 55%" },
  hedgeTrimmerTopiary: { src: hedgeTrimmerTopiary, alt: "Hedge trimmer shaping a dense evergreen hedge", position: "50% 50%" },
  uprootedTreeBuilding: { src: uprootedTreeBuilding, alt: "Uprooted tree lying beside a building after a storm", position: "40% 50%" },
  fallenTreePath: { src: fallenTreePath, alt: "Fallen tree blocking a path through woodland", position: "50% 50%" },
  manorHouseGoldenLight: { src: manorHouseGoldenLight, alt: "Stone manor house and gardens in low golden light", position: "50% 60%" },
  stoneHouseTallHedge: { src: stoneHouseTallHedge, alt: "Stone house standing above tall hedges in evening sun", position: "50% 45%" },
  brickCottageLawn: { src: brickCottageLawn, alt: "Brick and flint cottage with a neat lawn and clipped hedge", position: "50% 60%" },
  oakCanopyLookingUp: { src: oakCanopyLookingUp, alt: "Looking up through a sunlit green canopy", position: "50% 50%" },
  openGrownOakMeadow: { src: openGrownOakMeadow, alt: "Mature open-grown oak at the edge of a meadow", position: "70% 50%" },
  mistyParklandOak: { src: mistyParklandOak, alt: "Oak in misty parkland with morning light through the branches", position: "60% 50%" },
  oakLeavesLowSun: { src: oakLeavesLowSun, alt: "Oak leaves backlit by low sun", position: "50% 50%" },
  filmClimb: { src: filmClimb, alt: "Arborist climbing a mature tree in front of a house", position: "56% 40%" },
  filmCut: { src: filmCut, alt: "Arborist cutting a large limb with a chainsaw, sawdust catching the light", position: "35% 45%" },
  filmRigging: { src: filmRigging, alt: "Ground crew guiding a suspended log away from a house", position: "55% 50%" },
  filmCrane: { src: filmCrane, alt: "Crane lifting a section of trunk clear of a roof, seen from above", position: "50% 50%" },
  filmLowering: { src: filmLowering, alt: "Crane lowering a trunk section onto a lawn while the crew stands clear", position: "55% 60%" },
  filmChipper: { src: filmChipper, alt: "Crew feeding branches into a wood chipper in a driveway", position: "42% 60%" },
  filmStump: { src: filmStump, alt: "Stump grinder cutting into a large stump on a lawn", position: "50% 55%" },
  filmRestored: { src: filmRestored, alt: "Aerial view of a garden after the tree has been removed", position: "60% 55%" },
  filmBefore: { src: filmBefore, alt: "Garden from above during a removal: bare trunk, cut branches and a crane beside the house", position: "60% 55%" },
  filmAfter: { src: filmAfter, alt: "The same garden from above once the tree is gone: clear lawn and a level circle of soil", position: "60% 55%" },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
export const isPhoto = (k: string): k is PhotoKey => k in photos;
