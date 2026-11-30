export default function deepfakedetector() {
  return (
    <main style={{ padding: "40px", maxWidth: "800px", margin: "auto" }}>
      <h1>Adresssing Class Imbalance in Deepfake Detection using ResNet-50 and threshold optimisation - Part II</h1>

      <p>DATE : Nov 30, 2026</p>

      <hr />
       
       <h2>This is a continuation of The part I</h2>
      <p>
        In the part I we were done with data preprocessing
      </p>

      <h2>Baseline training setup - ResNet-50 </h2>
      <p><li>Some baseline training configuration to make an effective model - Stochastic Gradient Descent (SGD) was used as the optimizer with momentum of 0.9 and weight decay of 1 x 10^-4 to mitiagte overfitting .</li>
        <li>The learning rate was initialised at 0.0005 and scheduled to be reduced overtime using StepLR scheduler</li>
        <li>For the loss function - CrossEntropyLoss was used with class weights set to [1.5,0.8]. </li>
         <li>To reduce overfitting variety of data augmentation techniques were applied like -  resizing , random cropping , horizontal flipping , rotation , color jittering</li>
          
      </p>

      
      <h2>Model progression Recorded - </h2>
      <p>
        const rows = [
  ["Baseline ResNet-50", "Standard Cross-Entropy; plain shuffling", "86.9%", "4.5%", "99.9%"],
  ["V2 Model", "Added WeightedRandomSampler (1/N_c)", "88.2%", "14.6%", "99.8%"],
  ["V3 Model", "Weighted sampling + early layer freezing", "87.9%", "13.5%", "99.6%"],
  ["V4 Model", "Weighted sampling + standard loss weighting", "88.2%", "17.98%", "99.3%"],
  ["V5 Model", "V4 + 20 epochs; LR decay (0.001 → 0.0005)", "88.28%", "24.16%", "99.01%"],
  ["V5 Improved", "25 epochs; reduced LR (0.0002)", "87.89%", "28.09%", "99.4%"],
  ["Specialist Model", "Amplified loss weight (20x, w_real=126.7)", "88.83%", "32.02%", "99.1%"],
];

<div style={{ overflowX: "auto" }}>
  <table style={{ borderCollapse: "collapse", width: "100%" }}>
    <caption style={{ fontWeight: "bold", marginBottom: 8 }}>
      Table 2: Iterative Model Progression Metrics (Validation Set)
    </caption>
    <thead>
      <tr>
        {["Iteration Version", "Technical Modifications", "Accuracy", "Real Recall", "Fake Recall"].map((h) => (
          <th key={h} style={{ textAlign: "left", padding: 8, borderBottom: "2px solid #999" }}>{h}</th>
        ))}
      </tr>
    </thead>
    <tbody>
      {rows.map((r) => (
        <tr key={r[0]}>
          {r.map((cell, i) => (
            <td key={i} style={{ padding: 8, borderBottom: "1px solid #ddd" }}>{cell}</td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
</div>
      </p>

      <h2>Model Architectures and Method </h2>
      <p>
       <li>My goal was to compare different CNN architectures for frame level - spatial deepfake detection , we test both ResNet-50 and YOLO independently we get to observe their strength and limitations.
        Why ResNet-50 and YOLO ? -</li>  
        <li>Resnet is a deep residual network , is made for binary classifiaction where as YOLO in contrast is designed for fast and general object detetcion and classification.</li>
        <li>Both the architectures were tested on CELEB-DF dataset , applying extensive preprocessing followed by training and evaluating them on key metrics - precision m recall , F1 score.</li>
        <li>The models were given input at frame level , preprocessing pipeline based on OpenCV that extracts a fixed number of frames from each videos , standardises them , feeds them into the model , predictions are then made independently for each fram with no consideration to temporal changes </li>
       <li>Comparing the two , I aimed to isolate the contribution of model architecture in overall performance in deepfake detection.</li>

    
        Initial baseline models of both ResNet-50 and YOLO - IMAGE OF BOTH

      </p>

      <h2>Baseline Resnet-50</h2>
       <li>I began with ResNet where I first tested the baseline architecture against the Imbalanced dataset and documented its performance - IMAGE .</li>
    
      <h2>Enhanced ResNet-50 Architecture</h2>
      <p><li>Enhanced Resnect architecture uses several improvements to address the imbalance problem - use of fully connected layers , batch normalisation and dropout. Layer freezing was also used to preserve the low level features such as edges and textures
        and fine tuned the later layers of the model that is used for more complex patterns.</li>
      </p>

       <h2>Specialist model training and Ensemble</h2>
       <p>
        <li>My goal was to make the model so skewed that it becomes good at detecting the minority class that is real-class even at the cost of poorly detecting the majority class - fake-class. </li>
        <li>The model has same architecture and layer freezing as the general model , to make it better at detecting the minority class I added extreme class weighting , w-real = fake_count / real_count and multiplied this with some amplification factor which was tested emperically. </li>
        <li>The ensemble fuses the output of the general model and the specialist model this helps us to improve the real-recall but not at the cost of accuracyy or fake-recall. </li>

       </p>

      <h2>Some strategies that helped -</h2>
      <p>Some strategies that helped in both performance and generalisation -
        <li>1. Applied layer freezing - to preserve the low-level feaatures learned from the pretraining,specifically - layer 1 and layer 2 .</li>
        <li>2. Incorporated weighted sampling using WeightedRandomSampler which ensured that every mini batch during training had balanced distribution of real and fake images.</li>
        <li>3. Used Haar face detection with 0.3 and 10 crops for the real image and 2 for the fake images from the Celeb-DF dataset videos.</li>
        <li>4. Applied augmentation that exposed the model to broader range of variations of image to reduce overfitting.</li>
        <li>5. Ensemble model - predictions of main model were combined with the specialist model.</li>
      </p>
      <h2>Dataset and Data Preprocessing </h2>
      <p>
       <li>I used the publically available CelebDF dataset, which corressponds to over 2 million individual video frames featuring 59 celebrities across genders , age groups and ethnic backgrounds.</li> 
      <li>I extracted individual frames prior to feeding the data into the model, The original height and widhth of the image was maintained</li>
      <li>Data augmentation was applied during training;The training set contained 623 real videos and 3947 fake videos, ratio of real and fake images is at 1 : 6.3 </li>
      <li>each video was annotated with 0 for fake video and 1 for real.</li>
      <li>The total dataset was split into 70/30/10 for training , validation and test respectively</li>
      </p>

      <h2>Enhanced FC layer </h2>
      <p>PUT IMAGE </p>

      <h2>For the rest check out the second part!</h2>

      <h2></h2>
      <h2>Technologies</h2>

      <ul>
        <li>computer vision</li>
        <li>Python</li>
        <li>OpenCV</li>
        <li>MediaPipe</li>
        
      </ul>
    </main>
  );
}