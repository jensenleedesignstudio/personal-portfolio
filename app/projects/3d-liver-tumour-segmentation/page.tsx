import Project from "../Project";

export default function LiverTumourSegmentationPage() {
  return (
    <Project repo="3d-liver-segmentation-project"
      video="NlUQG9ndlI4" videoTitle="3D liver tumour segmentation demo">
      a 3d liver and tumour segmentation model using pytorch,
      monai, and u-net to identify regions in ct scans. developed an end-to-end pipeline for preprocessing,
      training, and inference, with a focus on reproducibility and segmentation accuracy.
    </Project>
  );
}
