CREATE TABLE produtos (
  id             integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nome           text    NOT NULL,
  marca          text    NOT NULL,
  categoria      text    NOT NULL CHECK (categoria IN ('celular', 'acessorio')),
  descricao      text    NOT NULL DEFAULT '',
  preco_centavos integer NOT NULL CHECK (preco_centavos >= 0),
  estoque        integer NOT NULL DEFAULT 0 CHECK (estoque >= 0)
);
