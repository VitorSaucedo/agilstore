import fs from 'fs';
import path from 'path';

/**
 * Define o caminho absoluto para o armazenamento de dados.
 * O uso de 'path.resolve' garante a compatibilidade de caminhos entre diferentes 
 * sistemas operacionais (Windows/Linux/macOS).
 */
const DATA_PATH = path.resolve('src/data/inventario.json');

export class InventoryRepository {
    
    /**
     * Recupera a coleção de produtos persistida.
     * Implementa uma leitura defensiva: retorna um array vazio caso o arquivo não exista 
     * ou esteja corrompido, evitando que a aplicação quebre no startup.
     */
    static read() {
        try {
            if (!fs.existsSync(DATA_PATH)) return [];
            const data = fs.readFileSync(DATA_PATH, 'utf-8');
            return JSON.parse(data || '[]');
        } catch (error) {
            console.error("Falha crítica na leitura do storage:", error);
            return [];
        }
    }

    /**
     * Persiste o estado atual da coleção de produtos.
     * Inclui lógica de infraestrutura para garantir a existência do diretório 'data' 
     * antes de tentar a escrita, prevenindo erros de 'Path Not Found'.
     */
    static save(data) {
        try {
            const dir = path.dirname(DATA_PATH);
            
            // Garante a criação recursiva da estrutura de pastas necessária
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }

            // Serializa o objeto com indentação para facilitar auditorias manuais no JSON
            fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));
        } catch (error) {
            console.error("Erro na persistência dos dados:", error);
        }
    }
}