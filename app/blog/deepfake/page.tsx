export default function deepfakedetector() {
  return (
    <main style={{ padding: "40px", maxWidth: "800px", margin: "auto" }}>
      <h1>Adresssing Class Imbalance in Deepfake Detection using ResNet-50 and threshold optimisation</h1>

      <p>DATE : Nov 27, 2026</p>

      <hr />
       
       <h2>Introduction</h2>
      <p>
        This was my second time applying the Computer Vision , Deeplearning , ML concepts explained in stanfords cs231n - Computer Vision course.
        My work addressess the imbalanced problem of dataset through ensemble architecture that combines training of a specialist model with extreme class weighting , class specific augmentation , layer freezing ,
        combining the prediction of general and specialist model and finally threshold optimisation.
      </p>

      <h2>The Exact Problem - </h2>

      <p>
        When we train any model we assume that the dataset should be balanced, that is in case of deepfake detection we assume that out of 100 images 50 would be real and 50 would be fake .
        The model sees 1:1 ratio during training of the model which is an ideal situation and hence unsuitable for deployment in real world.
        The existing ResNet-50 model performed well when trained on balanced dataset but when trained on imbalanced dataset it achieved high performance in one class while failing to detect the other class.
        If the dataset has 10,000 images with 9,000 fake images and 1,000 real images the accuracy still comes out to be 90% as even if the model predicts "fake" each time the accuracy remains 90%.
        Where as the real-recall is at 4.5% and fake-recall is above 99.9%.
        This is the exact problem I addressed with ResNet-50 baseline architecture where the accuray is misleading and concealing the actual problem of real-image detection.
      </p>
      <h2>Existing Related work</h2>
      <p>
        CNN architectures like that of ResNet-50 and YOLO are important in identifying and labeling deepfakes due to their proven effectiveness in image classification and feature extraction
        Cnn are widely used in various computer vision application including deepfake detection. ResNet-50 with its architecture and Residual connections excels at identifying suble differences between authentic and manipulated images 
        making it effective for identifying deepfake images 

        YOLO on the other hand is known for speed and accuracy in idenitifying the altered content. Integrating these archietctures makes robust model for identifying even subtle manipulations in the image . These models are often deployed using the ensemble approach
        this ensures we get best of both the architectures.
      </p>

      <h2>Model Architectures and Method </h2>
      <p>
        My goal was to compare different CNN architectures for frame level - spatial deepfake detection , we test both ResNet-50 and YOLO independently we get to observe their strength and limitations.
        Why ResNet-50 and YOLO ? - 
        Resnet is a deep residual network , is made for binary classifiaction where as YOLO in contrast is designed for fast and general object detetcion and classification.
        Both the architectures were tested on CELEB-DF dataset , applying extensive preprocessing followed by training and evaluating them on key metrics - precision m recall , F1 score.
        The models were given input at frame level , preprocessing pipeline based on OpenCV that extracts a fixed number of frames from each videos , standardises them , feeds them into the model , predictions are then made independently for each fram with no consideration to temporal changes 
        Comparing the two , I aimed to isolate the contribution of model architecture in overall performance in deepfake detection.

    
        Initial baseline models of both ResNet-50 and YOLO - IMAGE OF BOTH

      </p>

      <h2>Baseline Resnet-50</h2>
       I began with ResNet where I first tested the baseline architecture against the Imbalanced dataset and documented its performance - IMAGE 
       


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