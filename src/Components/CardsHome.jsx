import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

function CardsHome() {
  return (
    <Row className="mt-4">

      <Col md={4}>
        <Card>
          <Card.Body>
            <Card.Title>Instituições</Card.Title>
            <Card.Text>
              Consulta das instituições de ensino extraídas do Censo Escolar.
            </Card.Text>
          </Card.Body>
        </Card>
      </Col>

      <Col md={4}>
        <Card>
          <Card.Body>
            <Card.Title>Dados Oficiais</Card.Title>
            <Card.Text>
              Informações obtidas a partir dos microdados do Censo Escolar.
            </Card.Text>
          </Card.Body>
        </Card>
      </Col>

      <Col md={4}>
        <Card>
          <Card.Body>
            <Card.Title>Matrículas</Card.Title>
            <Card.Text>
              Visualização da quantidade de matrículas por instituição.
            </Card.Text>
          </Card.Body>
        </Card>
      </Col>

    </Row>
  );
}

export default CardsHome;