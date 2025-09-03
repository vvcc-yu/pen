import styled, { keyframes } from 'styled-components';

const words = ['iPhone', '13', 'Pro', '强得很！'];

const change = keyframes`
  0%, 5%, 100% {
    filter: blur(0px);
    opacity: 1;
  }
  50%, 80% {
    filter: blur(80px);
    opacity: 0;
  }
`;

const Container = styled.div`
  position: relative;
  width: 15vw;
  height: 20vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #000;
  font-family: 'Montserrat', sans-serif;
  font-size: 60px;
  color: #fff;
  filter: contrast(15);
`;

const Word = styled.span<{ $delay: string }>`
  position: absolute;
  animation: ${change} 8s infinite ease-in-out;
  animation-delay: ${({ $delay }) => $delay};
`;

export default function Pen() {
  return (
    <Container>
      {words.map((w, i) => (
        <Word key={w} $delay={`${(i * 2 - 8).toFixed(2)}s`}>{w}</Word>
      ))}
    </Container>
  );
}