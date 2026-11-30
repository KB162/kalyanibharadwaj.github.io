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

export default function DeepfakePart3() {
  return (
    <main style={{ padding: "40px", maxWidth: "800px", margin: "auto" }}>
      <h1>
        Addressing Class Imbalance in Deepfake Detection using ResNet-50 and Threshold
        Optimisation - Part III
      </h1>

      <p>DATE : Nov 30, 2026</p>

      <hr />

      <h2>Continuing from Part II</h2>
      <p>
        In <Link href="/blog/deepfake-part2">Part II</Link> we followed the models from the
        baseline to the specialist and tuned the decision threshold on the validation set.
        In this final part we evaluate everything on the held-out test set, compare it with
        a YOLOv11n baseline, and look at which techniques actually mattered.
      </p>

      <h2>Ensemble test results</h2>
      <p>
        Table 5 shows the final test set evaluation on 89 real test faces. The specialist
        alone finds more real faces than the general model, but the dual ensemble does best:
        82.0% real recall, 91.3% fake recall and the highest test AUC of 0.938.
      </p>

      <DataTable
        caption="Table 5: Final Test Set Evaluation (89 Real Test Faces Split)"
        headers={["Classifier Setup", "Real Recall", "Fake Recall", "Test AUC"]}
        rows={[
          ["General Model (V7)", "70.8%", "92.7%", "0.924"],
          ["Specialist Model (V3)", "75.3%", "90.3%", "0.912"],
          ["Dual Ensemble (General + Specialist)", "82.0% [74.2, 89.9]", "91.3%", "0.938"],
        ]}
      />

      <h2>Comparison with YOLOv11n</h2>
      <p>
        I also trained YOLOv11n as a detection baseline. Table 6 shows the comparison.
      </p>

      <DataTable
        caption="Table 6: Comparison with YOLOv11n Detection Baseline"
        headers={["Architecture", "Precision", "Recall (Real)", "Recall (Fake)", "Macro F1", "Accuracy"]}
        rows={[
          ["YOLOv11n (10 Epochs, Aug OFF)", "0.654", "30.2%", "89.5%", "0.654", "84.1%"],
          ["YOLOv11n (30 Epochs, Aug ON)", "0.811", "57.9%", "93.6%", "0.779", "92.4%"],
          ["Proposed ResNet-50 Ensemble", "0.430", "82.0%", "91.3%", "0.814", "88.8%"],
        ]}
      />

      <p>
        YOLOv11n is strong at real-time object localisation and reaches 92.4% accuracy, but
        its real-class recall of 57.9% lags behind the ResNet ensemble at 82.0%. General
        object detectors struggle with subtle facial manipulation artifacts when the classes
        are imbalanced. The trade-off is that the ensemble has lower precision (0.430) and
        accuracy (88.8%), since it was tuned to catch real faces first.
      </p>

      <h2>Ablation hierarchy: what actually worked?</h2>
      <p>Ranking every technique by how much it helped:</p>
      <ol>
        <li>
          <strong>Data preprocessing and sampling (Rank 1).</strong> Face cropping and
          extracting 10 real frames per video gave the single largest gain, with AUC rising
          from 0.736 to 0.935.
        </li>
        <li>
          <strong>Validation threshold tuning (Rank 2).</strong> Optimising the decision
          cutoff boosted real recall by +18% to +48%, with manageable precision trade-offs.
        </li>
        <li>
          <strong>General-specialist ensembling (Rank 3).</strong> Combining the two models
          added +8.0 to +11.1 percentage points of real recall.
        </li>
        <li>
          <strong>Weighted sampling (Rank 4).</strong> PyTorch WeightedRandomSampler was the
          only loss-side modification that reliably improved single-model real recall, from
          4.5% to 14.6%.
        </li>
        <li>
          <strong>Minimal impact (Rank 5).</strong> FC head modifications, layer freezing,
          loss re-weighting without sampling, and SGD momentum adjustments provided minimal
          benefit.
        </li>
      </ol>

      <h2>Conclusion</h2>
      <p>
        Overall accuracy is a misleading metric for deepfake detection under class
        imbalance. A baseline ResNet-50 trained on Celeb-DF v2 reaches 86.9% accuracy but
        fails on 95.5% of authentic real faces.
      </p>
      <p>
        By combining dynamic face cropping, temporal frame expansion, class-weighted
        sampling, loss-amplified specialist training, dual-model logit ensembling and
        validation threshold optimisation, real-class recall rises to 82.0% on the test
        split, with 91.3% fake recall and an AUC of 0.938.
      </p>
      <p>
        There is an important limit, though. On an identity-disjoint split, real recall
        drops to 55.0%. Frame-level benchmarks overestimate how well a model generalises to
        people it has never seen.
      </p>

      <h2>Future scope: spatio-temporal extension</h2>
      <p>
        Single-frame CNN models can analyse spatial facial anomalies, but they cannot
        capture temporal inconsistencies across frames, such as inter-frame flickering,
        unnatural eye blinking rates or motion boundary glitches. Future work will build on
        this imbalance-resilient spatial backbone to create a spatio-temporal deepfake
        pipeline that integrates LSTM modules, Transformer encoders and Dynamic Difference
        Modules (DDM).
      </p>

      <h2>References</h2>
      <ol style={{ paddingLeft: 24 }}>
        <li>
          Y. Derisma and Silvana, &ldquo;Balancing deepfake detection using weighted loss and
          sampling with R3D-18,&rdquo; Proc. IEEE 9th Int. Conf. Softw. Eng. Comput. Syst.
          (ICSECS), pp. 102-108, 2025.
        </li>
        <li>
          A. Bhattacharjee, K. Islam, K. Anan, A. Intesher, A. A. Fuad, U. Saha, and H.
          Imtiaz, &ldquo;CAE-Net: Generalized deepfake image detection using convolution and
          attention mechanisms with spatial and frequency domain features,&rdquo; J. Vis.
          Commun. Image Represent., vol. 115, p. 104679, 2026.
        </li>
      </ol>

      <p style={{ marginTop: 32 }}>
        <Link href="/blog/deepfake-part2">Back to Part II</Link>
        {" | "}
        <Link href="/blog">All posts</Link>
      </p>

      <h2>Technologies</h2>
      <ul>
        <li>Computer vision</li>
        <li>Python</li>
        <li>PyTorch</li>
        <li>OpenCV</li>
        <li>MediaPipe</li>
        <li>YOLOv11n</li>
      </ul>
    </main>
  );
}