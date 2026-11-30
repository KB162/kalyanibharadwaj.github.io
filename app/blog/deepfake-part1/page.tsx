export default function deepfakedetector() {
  return (
    <main style={{ padding: "40px", maxWidth: "800px", margin: "auto" }}>
      <h1>Adresssing Class Imbalance in Deepfake Detection using ResNet-50 and threshold optimisation</h1>

      <p>DATE : Nov 27, 2026</p>

      <hr />
       
       <h2>Introduction</h2>
      <p>
        This was my second time applying the Computer Vision , Deep Learning , ML concepts explained in stanford's cs231n - Computer Vision course.
        My work addressess the Imbalanced problem of dataset through ensemble architecture that combines training of a specialist model with extreme class weighting , class specific augmentation , layer freezing ,
        combining the prediction of general and specialist model and finally threshold optimisation.
      </p>

      <h2>The Exact Problem - </h2>

      <p>
        <li>When we train any model we assume that the dataset should be balanced, that is in case of deepfake detection we assume that out of 100 images 50 would be real and 50 would be fake .</li>
        <li>The model sees 1:1 ratio during training of the model which is an ideal situation and hence unsuitable for deployment in real world.</li>
        <li>The existing ResNet-50 model performed well when trained on balanced dataset but when trained on imbalanced dataset it achieved high performance in one class while failing to detect the other class.</li>
        <li>If the dataset has 10,000 images with 9,000 fake images and 1,000 real images the accuracy still comes out to be 90% as even if the model predicts "fake" each time the accuracy remains 90%.</li>
        <li>Where as the real-recall is at 4.5% and fake-recall is above 99.9%.</li>
        <li>This is the exact problem I addressed with ResNet-50 baseline architecture where the accuray is misleading and concealing the actual problem of real-image detection.</li>
      </p>
      <h2>Existing Related work</h2>
      <p>
        <li>CNN architectures like that of ResNet-50 and YOLO are important in identifying and labeling deepfakes due to their proven effectiveness in image classification and feature extraction</li>
        <li>CNN are widely used in various computer vision application including deepfake detection. ResNet-50 with its architecture and Residual connections excels at identifying suble differences between authentic and manipulated images 
        making it effective for identifying deepfake images </li>
        <li>YOLO on the other hand is known for speed and accuracy in idenitifying the altered content. Integrating these archietctures makes robust model for identifying even subtle manipulations in the image . These models are often deployed using the ensemble approach
        this ensures we get best of both the architectures.</li>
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

      <h2></h2>

      <h2></h2>
      <h2>Technologies</h2>

      <ul>
        <li>computer vision</li>
        <li>Python</li>
        <li>OpenCV</li>
        <li>MediaPipe</li>
        
      </ul>

      <h2>What I Learned</h2>

      <p>
        This project taught me how computer vision can be used for recognising objects and hence help build autonomous systems 
       
      </p>
    </main>
  );
}