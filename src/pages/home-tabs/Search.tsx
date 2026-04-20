import { IonButton, IonButtons, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCol, IonContent, IonGrid, IonHeader, IonIcon, IonItem, IonLabel, IonList, IonMenuButton, IonPage, IonRow, IonSearchbar, IonTitle, IonToolbar} from '@ionic/react';
import { useState, useEffect } from 'react';


const Search: React.FC = () => {
  const games =[
    {name:'Pokemon Yellow'},
    {name:'Mega Man X'},
    {name:'The Legend of  Zelda'},
    {name:'Pac-man'},
    {name:'Super Mario World'},
  ]

  const[searchText, setSearchText] = useState("");
  const[filtered, setFilteredGames] = useState(games);

  useEffect (()=>{
     const debounce = setTimeout(()=>{
        const filtered = games.filter(game=>
            game.name.toLowerCase().includes(searchText.toLowerCase())
        );
        setFilteredGames(filtered);
    },400);
    return () =>clearTimeout(debounce);

  },[searchText]);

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

          <IonSearchbar 
            placeholder='Search Games...'
            value={searchText}
            debounce={0}
            onIonInput={(e) => setSearchText(e.detail.value!)}
            />
          
          <IonList className="ion-padding">
            {filtered.map((item,index)=>(
              //<IonCard key={Index}>
              <IonItem>
                

              <IonCard>
                <img alt="Silhouette of mountains" src="https://ionicframework.com/docs/img/demos/card-media.png"/>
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
export default Search;
