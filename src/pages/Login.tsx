import { IonHeader, IonPage, IonTitle, IonToolbar, useIonRouter, IonContent, IonButton} from '@ionic/react';

const Login: React.FC = () => {
  const navigation = useIonRouter();
  
  const doLogin = () =>{
    navigation.push('/app', 'forward', 'replace');
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle><h1> is the Login Page </h1></IonTitle>
        </IonToolbar>   
      </IonHeader>

          <IonContent className="ion-padding">
            <IonButton expand='full' onClick={()=> doLogin()}>
            Login
            </IonButton>
            
          </IonContent>
    </IonPage>
  );
};

export default Login;