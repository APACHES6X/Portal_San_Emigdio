import React from 'react';
import { Card, Typography, Tag, Space, Button } from 'antd';
import { DownloadOutlined } from '@ant-design/icons';
import { Article } from '../../types/article';

const { Title, Paragraph, Text } = Typography;

interface ArticleCardProps {
    article: Article;
    onDownload: (id: number) => void;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({ article, onDownload }) => {
    const keywords = article.palabrasclave?.split(',') || [];

    return (
        <Card 
            className="article-card"
            hoverable
        >
            <Title level={4}>{article.titulo}</Title>
            <Paragraph>{article.resumen}</Paragraph>
            
            <Space direction="vertical" size="small" style={{ width: '100%' }}>
                {article.revista && (
                    <Text strong>
                        Revista: <Text>{article.revista}</Text>
                    </Text>
                )}
                
                <Text strong>
                    Fecha: <Text>{new Date(article.fechasubida).toLocaleDateString()}</Text>
                </Text>

                <Space wrap>
                    {keywords.map((keyword, index) => (
                        <Tag key={index} color="green">
                            {keyword.trim()}
                        </Tag>
                    ))}
                </Space>

                <Button 
                    type="primary" 
                    icon={<DownloadOutlined />}
                    onClick={() => onDownload(article.articuloid)}
                    disabled={!article.urlarchivo}
                >
                    Descargar PDF
                </Button>
            </Space>
        </Card>
    );
};