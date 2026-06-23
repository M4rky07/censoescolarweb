import { useState } from 'react';
import { Container, Form, Table } from 'react-bootstrap';

function InstituicaoEnsino() {
  const [instituicoes] = useState(() => {
    return (
      JSON.parse(
        localStorage.getItem('instituicoes')
      ) || []
    );
  });

  const [busca, setBusca] = useState('');

  const instituicoesFiltradas = instituicoes.filter((ie) =>
    ie.no_entidade
      .toLowerCase()
      .includes(busca.toLowerCase())
  );

  return (
    <Container className="mt-4">
      <h2>Instituições de Ensino</h2>

      <Form.Group className="mb-3">
        <Form.Control
          type="text"
          placeholder="Pesquisar instituição..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
      </Form.Group>

      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Código</th>
            <th>Instituição</th>
            <th>Município</th>
            <th>UF</th>
            <th>Matrículas</th>
          </tr>
        </thead>

        <tbody>
          {instituicoesFiltradas.map((ie) => (
            <tr key={ie.co_entidade}>
              <td>{ie.co_entidade}</td>
              <td>{ie.no_entidade}</td>
              <td>{ie.no_municipio}</td>
              <td>{ie.sg_uf}</td>
              <td>{ie.qt_mat_bas}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
}

export default InstituicaoEnsino;