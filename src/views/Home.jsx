import { Col, Container, Row } from 'react-bootstrap';
import CarouselHome from '../Components/CarouselHome';
import CardsHome from '../Components/CardsHome';
import './Home.css';

const Home = () => {
  let itens = [
    {
      imgSrc:
        'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=932&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      legenda: 'Crianças conseguindo acesso a educação na escola.',
      titulo: 'Estudo desde cedo!',
      descricao: 'Alunos conseguindo a possibilidade de acesso à educação.',
    },
    {
      imgSrc:
        'https://images.unsplash.com/photo-1776178320152-90f9bc841e7b?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D  ',
      legenda: 'Adolescentes participando de atividades extracurriculares',
      titulo: 'Faça atividades extracurriculares na Escola',
      descricao: 'Alunos participando de atividades extracurriculares no IFPB.',
    },
  ];

  return (
    <Container>
      <CarouselHome itensCarrossel={itens}></CarouselHome>

      <Row>
        <Col></Col>
        <Col></Col>
        <Col></Col>
      </Row>
     <CardsHome />

    </Container>
    
  );
};

export default Home;