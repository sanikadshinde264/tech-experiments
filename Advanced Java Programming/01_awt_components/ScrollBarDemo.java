import java.awt.*;
import java.awt.event.*;

public class ScrollBarDemo {
    public static void main(String[] args) {
        // Create a Frame
        Frame frame = new Frame("Simple AWT Scroll Bar Example");

        // Create a TextArea with initial content
        TextArea textArea = new TextArea(
        "This is a scrollable text area. " +
        "Scroll bars allow the user to scroll through the content. " +
        "This example demonstrates basic scrolling functionality. " +
        "More text added here to enable scrolling. ",
        10, 50, TextArea.SCROLLBARS_VERTICAL_ONLY
        );

        // Create a Scrollbar
        Scrollbar scrollbar = new Scrollbar(Scrollbar.VERTICAL);

        // Set scrollbar properties
        scrollbar.setMinimum(0);
        scrollbar.setMaximum(100);
        scrollbar.setUnitIncrement(1);
        scrollbar.setBlockIncrement(10);

        // Create a Panel to hold the TextArea and Scrollbar
        Panel panel = new Panel();
        panel.setLayout(new BorderLayout());
        panel.add(textArea, BorderLayout.CENTER);
        panel.add(scrollbar, BorderLayout.EAST);

        // Add a listener to synchronize the TextArea with the scrollbar
        scrollbar.addAdjustmentListener(new AdjustmentListener() {
            @Override
            public void adjustmentValueChanged(AdjustmentEvent e) {
                // Scroll the text area based on the scrollbar value
                textArea.setCaretPosition(scrollbar.getValue());
            }
        });

        // Set up the Frame
        frame.add(panel);
        frame.setSize(400, 300);
        frame.setVisible(true);

        // Add a WindowListener to close the Frame when the user clicks the close button
        frame.addWindowListener(new WindowAdapter() {
            @Override
            public void windowClosing(WindowEvent e) {
                System.exit(0);
            }
        });
    }
}
