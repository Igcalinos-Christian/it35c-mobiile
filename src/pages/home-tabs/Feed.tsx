import { IonButtons, IonContent, IonHeader, IonItem, IonLabel, IonList, IonMenuButton, IonPage, IonTitle, IonToolbar} from '@ionic/react';

const Feed: React.FC = () => {

  const games =[
    {name:'Pokemon Yellow'},
    {name:'Mega Man X'},
    {name:'The Legend of  Zelda'},
    {name:'Pac-man'},
    {name:'Super Mario World'},
  ]

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
              <IonMenuButton></IonMenuButton>
          </IonButtons>
          <IonTitle>Akoang mobayl ap</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
      </IonContent>
    </IonPage>
  );
};

export default Feed;
