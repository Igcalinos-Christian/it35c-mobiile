import { IonButton, IonButtons, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCol, IonContent, IonGrid, IonHeader, IonIcon, IonItem, IonLabel, IonList, IonMenuButton, IonPage, IonRow, IonTitle, IonToolbar} from '@ionic/react';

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
          <IonList className="ion-padding">
            {games.map((item,index)=>(
              //<IonCard key={Index}>
              <IonItem>
                

              <IonCard>
                <img alt="Silhouette of mountains" src="https://ionicframework.com/docs/img/demos/card-media.png" />
                <IonCardHeader>
                  
                  <IonCardTitle><IonLabel>{item.name}</IonLabel></IonCardTitle>
                  <IonCardSubtitle>Card Subtitle</IonCardSubtitle>
                </IonCardHeader>
                <IonCardContent></IonCardContent>
                <IonGrid>
                      <IonRow>
                        <IonCol>
                      <IonButton fill="clear">
                        <IonIcon icon="thumbsUpOutline"></IonIcon>
                        <IonLabel style={{marginLeft: '5px'}}>Like</IonLabel>
                      </IonButton>
                    </IonCol>

                     <IonCol>
                      <IonButton fill="clear">
                        <IonIcon icon="chatboxOutLine"></IonIcon>
                        <IonLabel style={{marginLeft: '5px'}}>Comment</IonLabel>
                      </IonButton>
                    </IonCol>

                    <IonCol>
                      <IonButton fill="clear">
                        <IonIcon icon="shareOutLine"></IonIcon>
                        <IonLabel style={{marginLeft: '5px'}}>Share</IonLabel>
                      </IonButton>
                    </IonCol>

                    </IonRow>
                  </IonGrid>
                </IonCard>
          </IonItem>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default Feed;
