import { AbrigoAnimais } from "./abrigo-animais";

describe('Abrigo de Animais', () => {

  test('Deve rejeitar animal inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
    expect(resultado.lista[0]).toBe('Fofo - abrigo');
    expect(resultado.lista[1]).toBe('Rex - pessoa 1');
    expect(resultado.lista.length).toBe(2);
    expect(resultado.erro).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal intercalando brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,LASER',
      'BOLA,NOVELO,RATO,LASER', 'Mimi,Fofo,Rex,Bola');

    expect(resultado.lista[0]).toBe('Bola - abrigo');
    expect(resultado.lista[1]).toBe('Fofo - pessoa 2');
    expect(resultado.lista[2]).toBe('Mimi - abrigo');
    expect(resultado.lista[3]).toBe('Rex - abrigo');
    expect(resultado.lista.length).toBe(4);
    expect(resultado.erro).toBeFalsy();
  });

  //Testes adicionais
  test('Loco só pode ser adotado se pessoa já tiver adotado outro animal', () => {
    const abrigo = new AbrigoAnimais();
    const resultado = abrigo.encontraPessoas(
      'RATO,BOLA,SKATE', 'RATO,BOLA,SKATE', 'Rex,Loco'
    );

    expect(resultado.lista.find(a => a.includes('Loco'))).toBe('Loco - abrigo');
  });

  test('Gatos não podem ter brinquedos reservados em conflito', () => {
    const abrigo = new AbrigoAnimais();
    const resultado = abrigo.encontraPessoas(
      'BOLA,LASER', 'BOLA,LASER', 'Mimi,Fofo'
    );

    expect(resultado.lista.some(a => a.includes('abrigo'))).toBe(true);
  });

  test('Rejeita brinquedo inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,XYZ', 'BOLA', 'Rex'
    );

    expect(resultado.erro).toBe('Brinquedo inválido');
  });

  test('Rejeita lista de animais duplicados', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,NOVELO', 'Rex,Rex'
    );
    expect(resultado.erro).toBe('Animal inválido');
  });

  test('Rejeita brinquedos duplicados de uma pessoa', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,RATO', 'BOLA,NOVELO', 'Rex'
    );
    expect(resultado.erro).toBe('Brinquedo inválido');
  });

  test('Pessoa não possui todos os brinquedos do Loco', () => {
  const abrigo = new AbrigoAnimais();
  const resultado = abrigo.encontraPessoas(
    'RATO,BOLA', 
    'RATO,BOLA', 
    'Loco'
  );
  expect(resultado.lista.find(a => a.includes('Loco'))).toBe('Loco - abrigo');
});

});
