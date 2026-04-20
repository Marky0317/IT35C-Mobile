import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent } from "@ionic/react"

const Favorites: React.FC = () => {
    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonTitle>Favorites</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent className="ion-padding">
                <h1>Favorites</h1>
            </IonContent>
        </IonPage>
    );
};
export default Favorites;