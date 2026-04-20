import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent } from "@ionic/react";

const Search: React.FC = () => {
    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonTitle>Search</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent className="ion-padding">
                <h1>Search</h1>
            </IonContent>
        </IonPage>
    );
};
export default Search;