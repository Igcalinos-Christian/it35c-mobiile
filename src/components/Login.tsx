import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonButton, IonModal, IonButtons } from '@ionic/react';
import ExploreContainer from '../components/ExploreContainer';
import './Template.css';

const Home: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Naa ka sa Login Page</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
       
        <ExploreContainer />

      </IonContent>
    </IonPage>
  );
};

export default Home;
