import Link from "next/link";

const border = "rgba(128, 128, 128, 0.5)";

function DataTable({
  caption,
  headers,
  rows,
}: {
  caption: string;
  headers: string[];
  rows: string[][];
}) {
  return (
    <div style={{ overflowX: "auto", margin: "24px 0" }}>
      <table style={{ borderCollapse: "collapse", width: "100%" }}>
        <caption style={{ fontWeight: "bold", marginBottom: 8, textAlign: "left" }}>
          {caption}
        </caption>
        <thead>
          <tr>
            {headers.map((h) => (
              <th
                key={h}
                style={{ textAlign: "left", padding: 8, borderBottom: `2px solid ${border}` }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((cell, j) => (
                <td key={j} style={{ padding: 8, borderBottom: `1px solid ${border}` }}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function DeepfakePart2() {
  return (
    <main style={{ padding: "40px", maxWidth: "800px", margin: "auto" }}>
      <h1>
        Addressing Class Imbalance in Deepfake Detection using ResNet-50 and Threshold
        Optimisation - Part II
      </h1>

      <p>DATE : Nov 30, 2026</p>

      <hr />

      <h2>Continuing from Part I</h2>
      <p>
        In Part I we covered the problem, the dataset and the data preprocessing. In this
        part we look at how the models were trained, how the results improved version by
        version, and how threshold tuning pushed real-class recall higher.
      </p>

      <h2>Baseline training setup - ResNet-50</h2>
      <ul>
        <li>
          Stochastic Gradient Descent (SGD) was used as the optimizer with a momentum of 0.9
          and a weight decay of 1 x 10^-4 to mitigate overfitting.
        </li>
        <li>
          The learning rate was initialised at 0.0005 and reduced over time using the StepLR
          scheduler.
        </li>
        <li>For the loss function, CrossEntropyLoss was used with class weights set to [1.5, 0.8].</li>
        <li>
          To reduce overfitting, a variety of data augmentation techniques were applied:
          resizing, random cropping, horizontal flipping, rotation and colour jittering.
        </li>
      </ul>

      <h2>Baseline ResNet-50</h2>
      <p>
        I began by testing the baseline architecture on the imbalanced dataset and
        documenting its performance.
      </p>
      {/* TODO: add baseline results image here */}

      <h2>Enhanced ResNet-50 architecture</h2>
      <p>
        The enhanced architecture uses several improvements to address the imbalance problem:
        fully connected layers, batch normalisation and dropout. Layer freezing was also
        used to preserve low-level features such as edges and textures, while the later
        layers were fine-tuned for more complex patterns.
      </p>
      {/* TODO: add enhanced FC layer image here */}

      <h2>Model progression</h2>
      <p>
        Table 2 shows how each change affected the model. Accuracy stayed close to 88% the
        whole time, but real recall climbed from 4.5% at baseline to 32.02% for the
        specialist model.
      </p>

      <DataTable
        caption="Table 2: Iterative Model Progression Metrics (Validation Set)"
        headers={["Iteration Version", "Technical Modifications", "Accuracy", "Real Recall", "Fake Recall"]}
        rows={[
          ["Baseline ResNet-50", "Standard Cross-Entropy; plain shuffling", "86.9%", "4.5%", "99.9%"],
          ["V2 Model", "Added WeightedRandomSampler (1/N_c)", "88.2%", "14.6%", "99.8%"],
          ["V3 Model", "Weighted sampling + early layer freezing", "87.9%", "13.5%", "99.6%"],
          ["V4 Model", "Weighted sampling + standard loss weighting", "88.2%", "17.98%", "99.3%"],
          ["V5 Model", "V4 + 20 epochs; LR decay (0.001 → 0.0005)", "88.28%", "24.16%", "99.01%"],
          ["V5 Improved", "25 epochs; reduced LR (0.0002)", "87.89%", "28.09%", "99.4%"],
          ["Specialist Model", "Amplified loss weight (20x, w_real=126.7)", "88.83%", "32.02%", "99.1%"],
        ]}
      />

      <h2>Specialist model training and ensemble</h2>
      <ul>
        <li>
          The goal was to make the model so skewed that it becomes good at detecting the
          minority class (real), even at the cost of detecting the majority class (fake)
          poorly.
        </li>
        <li>
          The specialist has the same architecture and layer freezing as the general model.
          To make it better at the minority class, I used extreme class weighting:
          w_fake = 1.0 and w_real = (N_fake / N_real) x amplification factor, which gives
          6.335 x 20.0 = 126.70. The amplification factor was tested empirically.
        </li>
        <li>
          The ensemble combines the logits of the general and specialist models with
          scalar weights (0.6 for the general model, 0.4 for the specialist), which improves
          real recall without hurting accuracy or fake recall too much.
        </li>
      </ul>

      <h2>Impact of preprocessing</h2>
      <p>
        Table 3 shows that isolating faces helped a little, but extracting multiple real
        frames through dynamic resampling gave the biggest jump in validation AUC.
      </p>

      <DataTable
        caption="Table 3: Impact of Data Preprocessing on Validation AUC"
        headers={["Preprocessing Stage", "Val AUC", "Analytical Observations"]}
        rows={[
          ["V6: Full Frames (Unfrozen)", "0.736", "Baseline unfreezing provided initial baseline AUC."],
          ["+ Face Crops (Haar Cascade)", "0.761", "Isolating face regions removed background shortcuts."],
          ["+ Dynamic Resampling (V7 Setup)", "0.935 (Test: 0.924)", "+0.174 AUC jump; multi-frame real extraction is critical."],
        ]}
      />

      <h2>Threshold tuning</h2>
      <p>
        Instead of the default 0.50 cutoff, candidate thresholds between 0.01 and 0.99 were
        swept on the validation set to maximise real-class recall while keeping fake-class
        recall at 90% or above. Table 4 shows the trade-off: a lower cutoff catches many
        more real images, at the cost of some fake recall and precision.
      </p>

      <DataTable
        caption="Table 4: Decision Threshold Tuning Trade-Offs (Validation Set)"
        headers={["Model Combination", "Cutoff (θ*)", "Real Recall", "Fake Recall", "Precision"]}
        rows={[
          ["V5 + Specialist", "0.50 (Default)", "28.1%", "95.0%", "47.2%"],
          ["V5 + Specialist", "0.39 (Tuned)", "41.6%", "89.9%", "39.4%"],
          ["V3 + Specialist", "0.50 (Default)", "18.0%", "99.3%", "80.0%"],
          ["V3 + Specialist", "0.09 (Optimized)", "48.3%", "89.9%", "43.0%"],
        ]}
      />

      <h2>Strategies that helped</h2>
      <p>These strategies improved both performance and generalisation:</p>
      <ol>
        <li>
          Layer freezing, to preserve the low-level features learned in pretraining
          (specifically layer 1 and layer 2).
        </li>
        <li>
          WeightedRandomSampler, which kept every mini-batch balanced between real and fake
          images.
        </li>
        <li>
          Haar face detection, with 10 crops for each real video and 2 for each fake video
          from the Celeb-DF dataset.
        </li>
        <li>Augmentation that exposed the model to a broader range of image variations.</li>
        <li>An ensemble that combined the main model with the specialist model.</li>
      </ol>

      <p style={{ marginTop: 32 }}>
        <Link href="/blog/deepfake-part3">Next: Part III - test results, ablation and conclusion</Link>
      </p>

      <h2>Technologies</h2>
      <ul>
        <li>Computer vision</li>
        <li>Python</li>
        <li>PyTorch</li>
        <li>OpenCV</li>
        <li>MediaPipe</li>
      </ul>
    </main>
  );
}