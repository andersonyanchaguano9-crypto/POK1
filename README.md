# Pokédex App

Una aplicación móvil desarrollada con Ionic y Angular que muestra información de Pokémon usando la PokéAPI.

## Características

- 🔍 **Buscador**: Busca Pokémon por nombre o número
- 🏷️ **Filtro por tipo**: Filtra Pokémon por sus tipos (fuego, agua, eléctrico, etc.)
- 📱 **Diseño responsivo**: Optimizado para móviles y tablets
- 🎨 **Interfaz moderna**: Diseño limpio con colores temáticos por tipo
- ⚡ **Carga rápida**: Optimizado para una experiencia fluida

## Tecnologías utilizadas

- **Ionic 8**: Framework para aplicaciones móviles híbridas
- **Angular 20**: Framework de desarrollo web
- **TypeScript**: Lenguaje de programación tipado
- **PokéAPI**: API REST para datos de Pokémon
- **RxJS**: Programación reactiva para manejo de datos

## Instalación

1. Clona el repositorio:
```bash
git clone https://github.com/tu-usuario/poke1.git
cd poke1
```

2. Instala las dependencias:
```bash
npm install
```

3. Ejecuta la aplicación:
```bash
ionic serve
```

## Funcionalidades

### Página Principal
- Lista de todos los Pokémon (primeros 151)
- Buscador en tiempo real
- Selector de filtro por tipo
- Tarjetas con información básica de cada Pokémon

### Información mostrada
- Imagen del Pokémon
- Nombre y número
- Altura y peso
- Tipos con colores temáticos

## API utilizada

Este proyecto utiliza la [PokéAPI](https://pokeapi.co/) para obtener información de los Pokémon.

## Estructura del proyecto

```
src/
├── app/
│   ├── services/
│   │   └── pokemon.service.ts    # Servicio para consumir la API
│   ├── folder/
│   │   ├── folder.page.ts        # Componente principal
│   │   ├── folder.page.html      # Template HTML
│   │   └── folder.page.scss      # Estilos CSS
│   └── ...
└── ...
```

## Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Agrega nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## Licencia

Este proyecto está bajo la Licencia MIT.