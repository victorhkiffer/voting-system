import "./App.css"
import Voto from "./components/Voto"
export default function App(){
  return (
    <div className="container-cards">
      <Voto
        src={
          "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Foto_oficial_do_senador_Fl%C3%A1vio_Bolsonaro_%28v._AgSen%29_%283x4%29.jpg/330px-Foto_oficial_do_senador_Fl%C3%A1vio_Bolsonaro_%28v._AgSen%29_%283x4%29.jpg"
        }
        nome={"Flavio Bolsonaro"}
      />

      <Voto
        src={
          "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Foto_oficial_de_Luiz_In%C3%A1cio_Lula_da_Silva_%28ombros%29_denoise.jpg/330px-Foto_oficial_de_Luiz_In%C3%A1cio_Lula_da_Silva_%28ombros%29_denoise.jpg"
        }
        nome={"Lula"}
      />

      <Voto
        src={
          "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Renan_Santos.png/500px-Renan_Santos.png"
        }
        nome={"Renan Santos"}
      />
      <Voto
        src={
          "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Romeu_Zema%2C_December_2024_%28cropped%29.jpg/250px-Romeu_Zema%2C_December_2024_%28cropped%29.jpg"
        }
        nome={"Romeu Zeuma"}
      />
      <Voto
        src={
          "https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Ministro_Aldo_Rebelo_2015.jpg/250px-Ministro_Aldo_Rebelo_2015.jpg"
        }
        nome={"Aldo Rebelo"}
      />
    </div>
  );
}