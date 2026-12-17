import java.net.URL;

public class UrlPartsDemo {
    public static void main(String[] args) {
        try {
            URL url = new URL("https://www.youtube.com/watch?v=yDbg3SGQ2DQ");

            System.out.println("Protocols : "+url.getProtocol());
            System.out.println("Hosts : "+url.getHost());
            System.out.println("Ports : "+url.getPort());
            System.out.println("Default Port Number : "+url.getDefaultPort());
            System.out.println("Query String : "+url.getQuery());
            System.out.println("Path : "+url.getPath());
            System.out.println("File : "+url.getFile());
        }
        catch(Exception e) {
            System.out.println(e);
        }
    }
}
