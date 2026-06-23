import { Container, Row, Col, Nav } from 'react-bootstrap';
import {
  IoHomeOutline,
  IoPersonOutline,
  IoMailOutline,
  IoSchoolOutline,
  IoLocationOutline,
} from 'react-icons/io5';

const Footer = () => {
  return (
    <footer
      className="text-light py-4 mt-5"
      style={{ backgroundColor: '#1a252c' }}
    >
      <Container>
        <Row className="gy-4">
          <Col md={4}>
            <div className="d-flex align-items-center mb-3">
              <IoSchoolOutline size={32} className="me-2" />
              <h5 className="mb-0">Censo Escolar</h5>
            </div>

            <p>
              Sistema para consulta e visualização de dados do Censo Escolar,
              permitindo acesso rápido às informações das instituições de ensino.
            </p>
          </Col>

          <Col md={4}>
            <h5>Navegação</h5>

            <Nav className="flex-column">
              <Nav.Link
                href="/"
                className="text-light d-flex align-items-center gap-2"
              >
                <IoHomeOutline />
                Home
              </Nav.Link>

              <Nav.Link
                href="/sobre"
                className="text-light d-flex align-items-center gap-2"
              >
                <IoPersonOutline />
                Sobre
              </Nav.Link>

              <Nav.Link
                href="/contato"
                className="text-light d-flex align-items-center gap-2"
              >
                <IoMailOutline />
                Contato
              </Nav.Link>
            </Nav>
          </Col>

          <Col md={4}>
            <h5>Informações</h5>

            <p className="mb-2">
              <IoLocationOutline className="me-2" />
              Instituto Federal da Paraíba
            </p>

            <p>
              Projeto acadêmico desenvolvido para fins educacionais e análise de
              dados do Censo Escolar.
            </p>
          </Col>
        </Row>

        <hr className="my-4" />

        <Row>
          <Col className="text-center">
            © {new Date().getFullYear()} Censo Escolar - IFPB. Todos os direitos
            reservados.
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;