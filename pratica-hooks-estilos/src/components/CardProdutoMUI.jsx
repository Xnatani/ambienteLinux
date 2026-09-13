import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  CardActions,
  Button,
} from '@mui/material';

export default function CardProdutoMUI({ imagem, nome, descricao, preco }) {
  const handleComprar = () => {
    alert(`Você comprou: ${nome} por R$ ${preco}`);
  };

  return (
    <Card sx={{ maxWidth: 320, marginTop: 2 }}>
      <CardMedia
        component="img"
        height="180"
        image={imagem}
        alt={nome}
      />

      <CardContent>
        <Typography gutterBottom variant="h6" component="div">
          {nome}
        </Typography>

        <Typography variant="body2" color="text.secondary">
          {descricao}
        </Typography>

        <Typography
          variant="h6"
          sx={{ marginTop: 2, color: '#15803d', fontWeight: 'bold' }}
        >
          R$ {preco}
        </Typography>
      </CardContent>

      <CardActions>
        <Button
          size="small"
          variant="contained"
          color="primary"
          onClick={handleComprar}
        >
          Comprar
        </Button>
      </CardActions>
    </Card>
  );
}