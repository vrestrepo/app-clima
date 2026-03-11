import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Home from "../app/page";

global.fetch = jest.fn();

describe("Weather App", () => {

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("input y botón funcionan correctamente", () => {
    render(<Home />);

    const input = screen.getByPlaceholderText("Ingresa una ciudad");
    const button = screen.getByText("Buscar");

    fireEvent.change(input, { target: { value: "London" } });

    expect(input).toHaveValue("London");
    expect(button).toBeInTheDocument();
  });

  test("muestra información del clima después de búsqueda exitosa", async () => {

    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        main: {
          temp: 25,
          humidity: 70
        },
        weather: [
          { description: "cielo claro" }
        ]
      })
    });

    render(<Home />);

    const input = screen.getByPlaceholderText("Ingresa una ciudad");
    const button = screen.getByText("Buscar");

    fireEvent.change(input, { target: { value: "Madrid" } });
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText(/Temperatura/i)).toBeInTheDocument();
      expect(screen.getByText(/Humedad/i)).toBeInTheDocument();
      expect(screen.getByText(/Descripción/i)).toBeInTheDocument();
    });
  });

  test("maneja error cuando ciudad es inválida", async () => {

    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: false
    });

    render(<Home />);

    const input = screen.getByPlaceholderText("Ingresa una ciudad");
    const button = screen.getByText("Buscar");

    fireEvent.change(input, { target: { value: "CiudadInvalida" } });
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText("Ciudad no encontrada")).toBeInTheDocument();
    });
  });

});